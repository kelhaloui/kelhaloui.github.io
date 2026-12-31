"""Finish teacher recordings at real acoustic gaps and retain TV playback margins."""
import json,subprocess,base64,concurrent.futures,os
from pathlib import Path
from collections import defaultdict
import numpy as np
import imageio_ffmpeg
ff=imageio_ffmpeg.get_ffmpeg_exe()
src=Path('tools/studio')
config=Path('tools/iqra')
out=Path('read/audio')
check=Path('tools/listen')
check.mkdir(parents=True,exist_ok=True)
rows=json.loads((config/'lines.json').read_text())
raw=[ff,'-hide_banner','-loglevel','error','-nostdin','-threads','1','-filter_threads','1']
def run(cmd,data):
    return subprocess.run(raw+cmd,input=data,check=True,stdout=subprocess.PIPE).stdout
def pcm(data):
    return np.frombuffer(run(['-f','mp3','-i','pipe:0','-f','s16le','-ar','24000','-ac','1','pipe:1'],data),dtype='<i2').astype(np.float32)
def encode(wave,tag=False):
    data=run(['-f','s16le','-ar','24000','-ac','1','-i','pipe:0','-c:a','libmp3lame','-b:a','64k','-write_xing','0','-id3v2_version','3' if tag else '0','-f','mp3','pipe:1'],wave.clip(-32500,32500).astype('<i2').tobytes())
    assert data.startswith(b'ID3' if tag else b'\xff\xf3') and len(data)>5000
    return data
def span(y):
    v=np.abs(y)
    active=np.flatnonzero(v>max(np.max(v)*.004,40))
    if not len(active):raise ValueError('silence')
    return active[0],active[-1]+1
def read(r):
    key,kind=r['id'],r['kind']
    meta=json.loads((src/(key+'.json')).read_text())
    text,rate,mode=meta['request']
    marks=meta['marks']
    wave=pcm((src/(key+'.mp3')).read_bytes())
    # Stream offsets precede the decoded voice by about one MP3 encoder delay
    # plus the service's preroll. Find the quietest 8 ms inside the stop closure
    # or the longer comma pause. Don't fade out at the metadata boundary.
    info={'key':key,'word':r['n'],'mode':mode}
    if mode!='full':
        if len(marks)<2:raise RuntimeError((key,text,marks))
        anchor=int(marks[-1][0]*24)
        shift=abs(int(rate[:-1]))
        if mode=='stop':low,high,aim=(83,154,124)
        elif mode=='link':
            low,high,aim=(68,139,106) if shift<=16 else (88,157,123)
        else:low,high,aim=-126,81,-32
        if mode=='pause' and len(marks)>2:
            print('Review multi-mark phrase',key,marks,flush=True)
        offsets=np.arange(low,high+1,2)
        samples=offsets*24+anchor
        power=np.array([np.mean(np.square(wave[t-96:t+96]))**.5 for t in samples])
        idx=np.argmin(power+.12*np.abs(offsets-aim))
        end=samples[idx]
        info.update(gap=int(power[idx]),shift=int(offsets[idx]))
        wave=wave[:end].copy()
        # Only soften the final few milliseconds of the inter-word gap.
        wave[-168:]*=np.linspace(1,0,168)
    a,b=span(wave)
    clean=wave[max(0,a-24*36):b+24*38].copy()
    peak=np.abs(clean).max()
    assert peak>450 and (b-a)>24*72,(key,a,b,peak)
    active=wave[a:b]
    rms=np.mean(active**2)**.5
    clean*=min(28400/peak,4500/max(rms,1),3.0)
    # Real silence before and after every recording, including embedded phonics.
    final=np.pad(clean,(24*174,24*470))
    embedded=kind in ('short','long','names')
    mp3=encode(final,embedded)
    back=pcm(mp3)
    left,right=span(back)
    assert left>24*160 and len(back)-right>24*440 and np.abs(back).max()>1600,(key,left,len(back)-right)
    info.update(ms=round((right-left)/24),start=int(left/24),tail=int((len(back)-right)/24))
    if False:(out/'edge'/(key+'.mp3')).write_bytes(mp3)
    return info,mp3 if embedded else None,np.pad(clean,(0,24*205))

groups=defaultdict(list);info={}
for r in rows:
    try:
        m,mp,w=read(r)
        info[r['id']]=m
        groups[r['kind']].append(w)
    except Exception as err:print('fail',r,err)
(check/'qa.json').write_text(json.dumps(info,ensure_ascii=False))
for kind,part in groups.items():
    for i in range(0,len(part),15):
        (check/(kind+str(i//15)+'.mp3')).write_bytes(encode(np.concatenate(part[i:i+15])))
