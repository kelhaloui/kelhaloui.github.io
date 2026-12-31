"""Build a per-chapter narration track with word cues for the published text."""
import asyncio, edge_tts, json, io, random, re, math, hashlib, difflib, subprocess
from pathlib import Path
from mutagen.mp3 import MP3
import imageio_ffmpeg
ff=imageio_ffmpeg.get_ffmpeg_exe()
books=json.loads(Path('tools/edge/qisas.json').read_text())
out=Path('tools/edge-output/books')
out.mkdir(exist_ok=True,parents=True)
temp=out.parent/'work'
temp.mkdir(exist_ok=True)
def simple(word):
    return re.sub(r'[^ء-ي٠-٩]','',word).replace('ـ','').replace('أ','ا').replace('إ','ا').replace('آ','ا').replace('ى','ي')
def build_timing(words,marks,ms):
    # Map character runs, accommodating joined vocatives and expanded numbers.
    spoken='';hits=[];target='';positions=[]
    for token,at,d in marks:
        val=simple(token)
        hits.extend([at+d*k/max(len(val),1) for k in range(len(val))])
        spoken+=val
    for w in words:
        positions.append(len(target));target+=simple(w)
    mapped={}
    matcher=difflib.SequenceMatcher(None,target,spoken,autojunk=False)
    for a,b,n in matcher.get_matching_blocks():
        for k in range(n):mapped[a+k]=hits[b+k]
    n=len(words)
    stamps=[mapped.get(p) for p in positions]
    if stamps[0] is None:stamps[0]=marks[0][1]
    stamps.append(ms)
    for i in range(1,n):
        if stamps[i] is None:
            j=i+1
            while stamps[j] is None:j+=1
            stamps[i]=stamps[i-1]+(stamps[j]-stamps[i-1])/(j-i+1)
    res=[]
    for i,w in enumerate(stamps[:-1]):
        t=min(ms-(n-i)*40,max(round(w),res[-1]+40 if res else 0))
        res.append(t)
    assert len(res)==n and res[0]>=0 and res[-1]<ms
    return res,round(matcher.ratio(),3)

async def take(name,words):
    line=' '.join(words)
    dest=temp/(hashlib.sha256(line.encode()).hexdigest()+'.mp3')
    cues=dest.with_suffix('.json')
    if dest.exists() and cues.exists():return dest.read_bytes(),json.loads(cues.read_text())
    for attempt in range(5):
        try:
            speech=edge_tts.Communicate(line,'ar-SA-HamedNeural',rate='-12%',pitch='+0Hz',boundary='WordBoundary',connect_timeout=12,receive_timeout=50)
            raw=bytearray(); marks=[]
            async for ev in speech.stream():
                if ev['type']=='audio':raw+=ev['data']
                elif ev['type']=='WordBoundary':marks.append((ev['text'],ev['offset']/10000,ev['duration']/10000))
            info=MP3(io.BytesIO(raw)).info
            assert marks and info.sample_rate==24000 and info.bitrate==48000 and len(raw)%144==0
            ms=len(raw)//6
            assert marks[-1][1]<ms+120 and ms>len(words)*95
            t,ratio=build_timing(words,marks,ms)
            if ratio<.86: print('Alignment',name,ratio,len(words),len(marks))
            if ratio<.68 and len(words)>8:raise ValueError('word alignment')
            dest.write_bytes(raw);cues.write_text(json.dumps(t))
            return raw,t
        except Exception as e:
            print('Attempt',name,attempt+1,type(e).__name__,getattr(e,'status',''))
            if attempt==4:raise RuntimeError('failed '+name) from None
            await asyncio.sleep(2**attempt+random.random())

def validate(blob):
    p=subprocess.run([ff,'-v','error','-nostdin','-f','mp3','-i','pipe:0','-ac','1','-ar','8000','-f','s16le','pipe:1'],input=blob,stdout=subprocess.PIPE,check=True)
    assert abs(len(p.stdout)/16-len(blob)/6)<65
    import array
    values=array.array('h',p.stdout)
    assert max(values)>1000 and min(values)<-1000
async def chapter(c):
    name=str(c['n'])
    groups=[];cur=[]
    for s in c['w']:
        if cur and len(' '.join(cur+s))>870:
            groups.append(cur);cur=[]
        cur+=s
    if cur:groups.append(cur)
    track=bytearray();times=[]
    for i,part in enumerate(groups):
        raw,marks=await take(name+'-'+str(i),part)
        times.extend(len(track)//6+x for x in marks);track.extend(raw)
        await asyncio.sleep(.16)
    quiz=len(track)//6
    raw,marks=await take(name+'-q',c['quiz'].split())
    track.extend(raw)
    assert len(times)==sum(map(len,c['w'])) and all(a<b for a,b in zip(times,times[1:])) and times[-1]<quiz
    await asyncio.to_thread(validate,track)
    (out/(name+'.mp3')).write_bytes(track)
    return [times,quiz,len(track)//6]
async def main():
    sem=asyncio.Semaphore(4)
    async def run(c):
        async with sem:
            ret=await chapter(c)
            if c['n']%10==0 or c['n']==1:print('Chapter',c['n'],len(ret[0]),ret[1],'ms')
            return ret
    entries=await asyncio.gather(*(run(c) for c in books),return_exceptions=True)
    bad=[repr(e)[:120] for e in entries if isinstance(e,Exception)]
    if bad: print(bad[:5]);raise RuntimeError('failed chapters '+str(len(bad)))
    (out/'cues.json').write_text(json.dumps(entries,separators=(',',':')))
    manifest={}
    for file in out.glob('*.mp3'):
        b=file.read_bytes()
        manifest[file.name]=hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()
    (out/'hashes.json').write_text(json.dumps(manifest))
    print('Complete',len(entries),'chapters,',sum(len(e[0]) for e in entries),'words,',sum(e[2] for e in entries)/60000,'minutes')
    import shutil
    shutil.rmtree(temp)
asyncio.run(main())
