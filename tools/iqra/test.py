import asyncio,json,edge_tts,random
from pathlib import Path
out=Path('tools/samples')
out.mkdir(exist_ok=True)
samples=["بَ","بِ","بُ","ثَ","ثِ","ثُ","قَ","قِ","قُ","أَ","إِ","أُ","ثَا","ثِي","ثُو","بَا","بِي","بُو","عَا","عِي","عُو","أَبْ","إِطْ","أَثْ","أَثْ أَوَّلًا.","أَبْ أَوَّلًا.","إِطْ أَوَّلًا.","أَبَّا","أَبِّي","أَبُّو","كِتَابٌ تَأَمَّلْ","شَرِبَ تَأَمَّلْ","أَبَّ تَأَمَّلْ","أَبِّ تَأَمَّلْ","أَبُّ تَأَمَّلْ","ثَا، تَأَمَّلْ","بَا، تَأَمَّلْ","بِي، تَأَمَّلْ","بُو، تَأَمَّلْ","كِتَابٌ، تَأَمَّلْ","بَا، تَابَ","بِي، تَابَ","بُو، تَابَ","بَ تِلْمِيذٌ","بِ تِلْمِيذٌ","بُ تِلْمِيذٌ","أُ تِلْمِيذٌ","إِ تِلْمِيذٌ","أَ تِلْمِيذٌ","طَ","طِ","طُ","عَ","عِ","عُ","بَـ","بِـ","بُـ","أَـ","إِـ","أُـ","شَرِبَ تِلْمِيذٌ","كِتَابٌ تِلْمِيذٌ","بَنْ","ذُنْ","إِنْ","بَاء","هَمْزَة"]
async def main():
 queue=asyncio.Queue()
 for v in ['Hamed']:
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
     async for t in edge_tts.Communicate(s,'ar-SA-'+v+'Neural',rate='-28%' if 12<=i<=29 or 35<=i<=42 else '-13%',pitch='+0Hz',boundary='WordBoundary',connect_timeout=12,receive_timeout=25).stream():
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
