import asyncio,json,edge_tts,random
from pathlib import Path
out=Path('tools/audition')
out.mkdir(exist_ok=True)
samples=["بَ.","بِ.","بُ.","بَا.","بِي.","بُو.","ثَ.","ثِ.","ثُ.","ثَا.","ثِي.","ثُو.","بَ، بِ، بُ.","بَا، بِي، بُو.","بَ تَابَ.","بِ تَابَ.","بُ تَابَ.","بَـ.","بَـاْ.","أَبْ.","أَبَّ.","أَبَّا.","أَبُّ.","بَنْ.","كِتَابٌ.","كِتَابُنْ.","بَابٌ.","بَابُنْ.","كِتَابٌ تَابَ.","شَرِبَ.","شَرِبَ تَابَ.","بَاء.","قُلْ بَ، ثُمَّ بِ، ثُمَّ بُ.","ثَلَاثَةٌ.","هَذِهِ وَرْدَةٌ.","أَ، إِ، أُ.","ثَا، ثِي، ثُو.","أَثْ.","أَبَّ تَابَ.","أَبِّ تَابَ.","أَبُّ تَابَ.","عَ، عِ، عُ.","ثَ، ثِ، ثُ.","بَا تَابَ.","بِـي تَابَ.","بُو تَابَ.","بَـا، بِـي، بُـو.","بَا، بَا.","كَتَبَ، كَتَبَ."]
async def main():
 queue=asyncio.Queue()
 for v in ['Hamed','Zariyah']:
  for i,s in enumerate(samples):
   if v=='Zariyah' and (14<=i<=23 or i>37):continue
   queue.put_nowait((v,i,s))
 async def worker():
  while not queue.empty():
   v,i,s=queue.get_nowait()
   key=v+str(i)
   for a in range(3):
    try:
     b=bytearray();m=[]
     async for t in edge_tts.Communicate(s,'ar-SA-'+v+'Neural',rate='-13%',pitch='+0Hz',boundary='WordBoundary',connect_timeout=12,receive_timeout=25).stream():
      if t['type']=='audio':b+=t['data']
      else:m.append((round(t['offset']/1e4),round(t['duration']/1e4)))
     assert b
     (out/(key+'.mp3')).write_bytes(b)
     print(key,s,len(b)//6,m)
     break
    except Exception as e:print(key,type(e).__name__);await asyncio.sleep(1+2*a)
   await asyncio.sleep(.16+random.random()*.13)
 await asyncio.gather(*(worker() for _ in range(5)))
asyncio.run(main())
