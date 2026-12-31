"""Build the Wonder Island MP3 packs. Only public game lines are submitted."""
import asyncio, edge_tts, json, io, subprocess, hashlib, random
import imageio_ffmpeg
from mutagen.mp3 import MP3
from pathlib import Path
from array import array

work=Path('tools/edge-output/edge')
work.mkdir(exist_ok=True,parents=True)
src=json.loads(Path('tools/edge/text.json').read_text())
voices={'ar':'ar-SA-HamedNeural','en':'en-GB-SoniaNeural','fr':'fr-FR-DeniseNeural'}
ff=imageio_ffmpeg.get_ffmpeg_exe()
def inspect(raw):
    # Edge produces mono 24 kHz MP3. Trim only complete trailing silent frames.
    info=MP3(io.BytesIO(raw)).info
    assert info.channels==1 and info.sample_rate==24000 and info.bitrate==48000
    pcm=subprocess.run([ff,'-hide_banner','-v','error','-f','mp3','-i','pipe:0','-f','s16le','-ac','1','pipe:1'],input=raw,stdout=subprocess.PIPE,check=True).stdout
    samples=array('h',pcm)
    blocks=[max(map(abs,samples[i:i+576])) for i in range(0,len(samples),576)]
    active=[i for i,v in enumerate(blocks) if v>=125]
    if len(active)<5 or max(blocks)<640: raise ValueError('quiet recording')
    if len(raw)%144==0 and len(blocks)*144==len(raw):
        raw=raw[:(active[-1]+7)*144]
    if not 0.18<len(raw)/6000<13.7: raise ValueError('out of range duration '+str(len(raw)/6000))
    return raw

def settings(kind,key):
    if kind=='number':return '-15%','+4Hz'
    if kind=='coach' and key in ('yes','again','total','left','share','found','counted','got','try'):return '+1%','+14Hz'
    if kind=='coach':return '-10%','+6Hz'
    if kind=='maths':return '-12%','+5Hz'
    return '-8%','+8Hz'

async def speak(lg,kind,key,text):
    pace,pitch=settings(kind,key)
    cache=work.parent/'partial'/lg
    cache.mkdir(exist_ok=True,parents=True)
    fn=cache/(kind+'-'+key+'.mp3')
    if key!='stars' and fn.is_file():return fn.read_bytes()
    for attempt in range(4):
        try:
            audio=bytearray()
            speech=edge_tts.Communicate(text,voices[lg],rate=pace,pitch=pitch,connect_timeout=12,receive_timeout=24)
            async for event in speech.stream():
                if event['type']=='audio':audio+=event['data']
            blob=await asyncio.to_thread(inspect,bytes(audio))
            if key!='stars':fn.write_bytes(blob)
            return blob
        except Exception as err:
            print(lg,key,'attempt',attempt+1,type(err).__name__,getattr(err,'status',''),str(err)[:50] if type(err)==ValueError else '')
            if attempt==3: raise RuntimeError('Failed '+lg+' '+key) from None
            await asyncio.sleep((2**attempt)*2+random.random())

def save(name,blob):
    (work/name).write_bytes(blob)

async def language(lg):
    idx=['en','fr','ar'].index(lg)
    lines=[('number',str(i),v) for i,v in enumerate(src['numbers'][lg])]
    lines.extend(('maths',k,v[idx]) for k,v in src['maths'].items())
    lines.extend(('story','t'+str(i),v[idx]) for i,v in enumerate(src['stories']))
    lines.extend(('coach',k,v[idx]) for k,v in src['feedback'].items())
    assert len(lines)==188
    meta,coach={},{}
    buf,feedback=bytearray(),bytearray()
    pieces={}
    file=0
    for n,(kind,key,text) in enumerate(lines):
        await asyncio.sleep(.18)
        clip=await speak(lg,kind,key,text)
        if kind=='coach':
            coach[key]=[len(feedback),len(clip)]
            feedback.extend(clip)
        else:
            if len(buf)+len(clip)>410000:
                save(lg+str(file)+'.mp3',buf); file+=1;buf.clear()
            meta[key]=[file,len(buf),len(clip)]
            buf.extend(clip)
            if kind=='number' and int(key)<=5: pieces[key]=clip
        if (n+1)%25==0:print(lg,n+1,'of 188')
    save(lg+str(file)+'.mp3',buf)
    save(lg+'coach.mp3',feedback)
    save(lg+'-3.mp3',pieces['3'])
    save(lg+'-count.mp3',b''.join(pieces[str(i)] for i in range(1,6)))
    chunks=[]
    for sentence in src['stars'][lg].split('|'):
        chunks.append(await speak(lg,'story','stars',sentence))
    save(lg+'-stars.mp3',b''.join(chunks))
    assert len(meta)==169 and len(coach)==19
    print(lg,'complete',len(meta),len(coach),'longest',max(v[-1] for v in meta.values())/6000)
    return meta,coach

async def main():
    results=await asyncio.gather(*(language(lg) for lg in voices),return_exceptions=True)
    for lg,result in zip(voices,results):
        if isinstance(result,Exception): print(lg,str(result)[:100])
    assert all(isinstance(x,tuple) for x in results)
    import shutil
    shutil.rmtree(work.parent/'partial')
    for i,name in enumerate(['index','coach']):
        (work/(name+'.json')).write_text(json.dumps({lg:m[i] for lg,m in zip(voices,results)},separators=(',',':')))
    audit={}
    for f in work.glob('*.mp3'):
        raw=f.read_bytes()
        audit[f.name]={'bytes':len(raw),'sha':hashlib.sha1(b'blob '+str(len(raw)).encode()+b'\0'+raw).hexdigest()}
    (work.parent/'edge-manifest.json').write_text(json.dumps(audit))
    print('Validated 564 game clips and 9 previews.')
asyncio.run(main())
