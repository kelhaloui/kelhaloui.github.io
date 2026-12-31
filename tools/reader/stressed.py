"""Build the I Read MP3 packs. Only public game lines are submitted."""
import asyncio, edge_tts, json, io, subprocess, hashlib, random
import imageio_ffmpeg
from mutagen.mp3 import MP3
from pathlib import Path
from array import array

work=Path('tools/stressed')
work.mkdir(exist_ok=True,parents=True)
src=json.loads(Path('tools/reader/stressed.json').read_text())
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
    if len(active)<3 or max(blocks)<370: raise ValueError('quiet recording')
    if len(raw)%144==0 and len(blocks)*144==len(raw):
        raw=raw[:(active[-1]+7)*144]
    if not 0.18<len(raw)/6000<26: raise ValueError('out of range duration '+str(len(raw)/6000))
    return raw


async def render(key,line):
    raw=line['text']
    kind=line['kind']
    out=work/(key+'.mp3')
    if out.exists():return True
    for attempt in range(4):
        try:
            data=bytearray()
            marks=[]
            stream=edge_tts.Communicate(raw,'ar-SA-HamedNeural',rate='-17%' if ' ' not in raw or key in ('0535','0549') else '-11%',pitch='+2Hz',boundary='WordBoundary',connect_timeout=14,receive_timeout=25)
            async for event in stream.stream():
                if event['type']=='audio':data+=event['data']
                else:marks.append(event)
            audio=await asyncio.to_thread(inspect,bytes(data))
            if len(marks)!=2:
                print('Boundary issue',key,len(marks))
                return False
            cutoff=marks[1]['offset']/1e7
            if not 0.2<cutoff<len(audio)/6000: return False
            at=cutoff+.052
            af='atrim=end=%.6f,afade=t=out:st=%.6f:d=.023,apad=pad_dur=.146' % (at,at-.023)
            af=af.replace('=.','=0.')
            ret=subprocess.run([ff,'-hide_banner','-v','error','-f','mp3','-i','pipe:0','-af',af,'-c:a','libmp3lame','-b:a','48k','-write_xing','0','-id3v2_version','0','-f','mp3','pipe:1'],input=audio,stdout=subprocess.PIPE,check=True)
            revised=inspect(ret.stdout)
            out.write_bytes(revised)
            return True
        except subprocess.CalledProcessError:raise
        except Exception as err:
            print(key,'attempt',attempt+1,type(err).__name__,getattr(err,'status',''),str(err)[:45] if type(err)==ValueError else '')
            if attempt<3:await asyncio.sleep(3*(2**attempt)+random.random())
    return False

async def main():
    queue=asyncio.Queue()
    for label,row in src.items():queue.put_nowait((label,row))
    failures=[]
    async def worker():
        while not queue.empty():
            key,line=queue.get_nowait()
            if not await render(key,line):failures.append(key)
            if int(key)%50==0:print('Reached',key,flush=True)
            await asyncio.sleep(.25+random.random()*.14)
    await asyncio.gather(*(worker() for _ in range(6)))
    print('Total',len(src),'failed',failures)
    if len(failures)>20:raise RuntimeError('Inspect failed prompts')
asyncio.run(main())
