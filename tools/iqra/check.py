"""Record the public I Read cards with Microsoft Edge Arabic speech."""
from pathlib import Path
import asyncio, json, random, sys, edge_tts
root=Path('tools/iqra')
items=[{"n":"بَابٌ","id":"0034","kind":"practice","text":"بَابٌ."},{"n":"شَرِبَ","id":"0036","kind":"practice","text":"شَرِبَ."},{"n":"بَيْتٌ","id":"0037","kind":"practice","text":"بَيْتٌ."},{"n":"مَحَطَّةٌ","id":"0180","kind":"example","text":"مَحَطَّةٌ."},{"n":"أَبْ","id":"0459","kind":"sukun","text":"أَبْ."},{"n":"إِبْ","id":"0460","kind":"sukun","text":"إِبْ."},{"n":"أُبْ","id":"0461","kind":"sukun","text":"أُبْ."},{"n":"أَثْ","id":"0466","kind":"sukun","text":"أَثْ."},{"n":"إِذْ","id":"0482","kind":"sukun","text":"إِذْ."},{"n":"إِطْ","id":"0511","kind":"sukun","text":"إِطْ."},{"n":"إِكْ","id":"0535","kind":"sukun","text":"إِكْ."},{"n":"إِهْ","id":"0549","kind":"sukun","text":"إِهْ."},{"n":"أَبَّ","id":"0563","kind":"shadda","text":"أَبَّ."},{"n":"أَبِّ","id":"0564","kind":"shadda","text":"أَبِّ."},{"n":"أَبُّ","id":"0565","kind":"shadda","text":"أَبُّ."},{"n":"إِبَّ","id":"0566","kind":"shadda","text":"إِبَّ."},{"n":"إِبِّ","id":"0567","kind":"shadda","text":"إِبِّ."},{"n":"إِبُّ","id":"0568","kind":"shadda","text":"إِبُّ."},{"n":"ءَنْ","id":"0979","kind":"tanween","text":"أَنْ."},{"n":"ءِنْ","id":"0981","kind":"tanween","text":"إِنْ."},{"n":"ءُنْ","id":"0983","kind":"tanween","text":"أُنْ."},{"n":"بَ","id":"s00","kind":"short","text":"بَ."},{"n":"بِ","id":"s01","kind":"short","text":"بِ."},{"n":"بُ","id":"s02","kind":"short","text":"بُ."},{"n":"ثَ","id":"s06","kind":"short","text":"ثَ."},{"n":"ثِ","id":"s07","kind":"short","text":"ثِ."},{"n":"ثُ","id":"s08","kind":"short","text":"ثُ."},{"n":"رَ","id":"s24","kind":"short","text":"رَ."},{"n":"رِ","id":"s25","kind":"short","text":"رِ."},{"n":"رُ","id":"s26","kind":"short","text":"رُ."},{"n":"ضَ","id":"s39","kind":"short","text":"ضَ."},{"n":"ضِ","id":"s40","kind":"short","text":"ضِ."},{"n":"ضُ","id":"s41","kind":"short","text":"ضُ."},{"n":"عَ","id":"s48","kind":"short","text":"عَ."},{"n":"عِ","id":"s49","kind":"short","text":"عِ."},{"n":"عُ","id":"s50","kind":"short","text":"عُ."},{"n":"فَ","id":"s54","kind":"short","text":"فَ."},{"n":"فِ","id":"s55","kind":"short","text":"فِ."},{"n":"فُ","id":"s56","kind":"short","text":"فُ."},{"n":"أَ","id":"s81","kind":"short","text":"أَ."},{"n":"إِ","id":"s82","kind":"short","text":"إِ."},{"n":"أُ","id":"s83","kind":"short","text":"أُ."},{"n":"أَلِف","id":"n00","kind":"names","text":"أَلِف."},{"n":"بَاء","id":"n01","kind":"names","text":"بَاء."},{"n":"ثَاء","id":"n03","kind":"names","text":"ثَاء."},{"n":"هَمْزَة","id":"n28","kind":"names","text":"هَمْزَة."},{"n":"بَا","id":"l00","kind":"long","text":"بَا."},{"n":"بِي","id":"l01","kind":"long","text":"بِي."},{"n":"بُو","id":"l02","kind":"long","text":"بُو."},{"n":"ثَا","id":"l06","kind":"long","text":"ثَا."},{"n":"ثِي","id":"l07","kind":"long","text":"ثِي."},{"n":"ثُو","id":"l08","kind":"long","text":"ثُو."},{"n":"طَا","id":"l42","kind":"long","text":"طَا."},{"n":"طِي","id":"l43","kind":"long","text":"طِي."},{"n":"طُو","id":"l44","kind":"long","text":"طُو."},{"n":"آ","id":"l81","kind":"long","text":"آ."},{"n":"إِي","id":"l82","kind":"long","text":"إِي."},{"n":"أُو","id":"l83","kind":"long","text":"أُو."}]
work=Path('tools/audio-check')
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
