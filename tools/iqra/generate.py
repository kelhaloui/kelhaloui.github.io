"""Record the public I Read cards with Microsoft Edge Arabic speech."""
from pathlib import Path
import asyncio, json, random, sys, edge_tts
root=Path('tools/iqra')
items=json.loads((root/'lines.json').read_text())
work=Path('tools/studio')
work.mkdir(exist_ok=True)
def plan(r):
    code=r['id']; text=r['text']; key=r['n']; kind=r['kind']
    if kind=='short':
        # A single Arabic character with sentence punctuation can be expanded
        # as an abbreviation. Use a connected form followed by a voiceless stop.
        return ({'أَ':'آ','أُ':'أُو','إِ':'إِي'}.get(key,key)+' تَابَ.', '-22%', 'link')
    if kind=='long':return (key+'، تَأَمَّلْ.', '-34%', 'pause')
    if kind=='names':return (key+'.','-13%','full')
    if kind=='shadda':return (key+' تَابَ.', '-22%', 'link')
    if kind=='sukun':return (key+'، أَوَّلًا.', '-26%', 'pause')
    if kind=='tanween':return (text.rstrip('.')+'، تَأَمَّلْ.', '-22%', 'pause')
    if kind=='guide' or (' ' in key and key!='عَبْدُ الْوَدُودِ'):return (text,'-10%','full')
    if key.endswith(('َ','ِ','ُ','ٌ','ً','ٍ','ًا','ًى')):
        return (text.rstrip('.')+' تَابَ.', '-15%', 'link')
    return (text,'-15%','full')
async def main():
    failures=[];q=asyncio.Queue();done=0
    custom=json.loads((root/'changes.json').read_text()) if (root/'changes.json').exists() else {}
    for r in items:
        key=r['id']
        request=list(custom.get(key,plan(r)))
        mp=work/(key+'.mp3');meta=work/(key+'.json')
        if mp.exists() and meta.exists() and json.loads(meta.read_text())['request']==request:continue
        q.put_nowait((key,request,mp,meta))
    print('Queued',q.qsize())
    async def worker():
        nonlocal done
        while not q.empty():
            key,request,mp,meta=q.get_nowait();text,rate,style=request
            for attempt in range(5):
                try:
                    stream=edge_tts.Communicate(text,'ar-SA-HamedNeural',rate=rate,pitch='+0Hz',boundary='WordBoundary',connect_timeout=12,receive_timeout=26)
                    speech=bytearray();marks=[]
                    async for v in stream.stream():
                        if v['type']=='audio':speech+=v['data']
                        elif v['type']=='WordBoundary':marks.append([round(v['offset']/10000,1),round(v['duration']/10000,1),v['text']])
                    assert len(speech)>1200 and len(speech)%144==0
                    mp.write_bytes(speech)
                    meta.write_text(json.dumps(dict(request=request,marks=marks),ensure_ascii=False))
                    if style!='full' and len(marks)!=2:print('Check marks',key,marks)
                    break
                except Exception as err:
                    print(key,attempt,type(err).__name__,getattr(err,'status',''))
                    if attempt==4:failures.append(key);break
                    await asyncio.sleep(2**attempt*2+random.random())
            done+=1
            if done%100==0:print('Completed',done)
            await asyncio.sleep(.2+random.random()*.1)
    await asyncio.gather(*(worker() for _ in range(6)))
    print('Failures',failures)
    if failures:raise RuntimeError('Check recordings')
asyncio.run(main())
