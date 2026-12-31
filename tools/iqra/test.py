import asyncio,json,edge_tts,random
from pathlib import Path
out=Path('tools/more')
out.mkdir(exist_ok=True)
samples=["آهْ، تَأَمَّلْ","آا، تَأَمَّلْ","أَا، تَأَمَّلْ","آ، تَابَ","آ تَابَ","آ تَامٌّ","آـ، تَأَمَّلْ","آآ، تَأَمَّلْ","إِطْ تَابَ.","إِذْ تَابَ.","إِكْ تَابَ.","إِنْ تَابَ.","إِطْ، تَأَمَّلْ","إِكْ، تَأَمَّلْ","إِهْ، تَأَمَّلْ","إِنْ، تَأَمَّلْ","إِطْ، إِطْ","إِذْ، إِذْ","إِهْ، إِهْ","أُو، تَأَمَّلْ","أُو تَابَ.","أُوْ، تَأَمَّلْ","أُوـ، تَأَمَّلْ","أُوُ، تَأَمَّلْ","إِي، تَأَمَّلْ","إِي تَابَ.","أُو أَوَّلًا.","أَا تَابَ","آا تَابَ","بَا تَابَ","أُ تَابَ","أُوْ تَابَ","يِي، تَأَمَّلْ","وُو، تَأَمَّلْ","هُو، تَأَمَّلْ","أَبْ، أَبْ","إِكْ أَوَّلًا.","أُوْ أَوَّلًا.","إِطْ أَوَّلًا.","إِهْ أَوَّلًا.","إِنْ أَوَّلًا.","إِكْ تِكْ.","إِهْ تِكْ.","أَبْ تِكْ.","لَا، تَأَمَّلْ","لِي، تَأَمَّلْ","لُو، تَأَمَّلْ","إِبْ، أَوَّلًا.","إِبْ أَوَّلًا.","إِبْ، إِبْ","أُبْ، أَوَّلًا.","أَبْ، أَوَّلًا."]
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
     async for t in edge_tts.Communicate(s,'ar-SA-'+v+'Neural',rate='-34%' if i<8 or 19<=i<=34 else '-26%',pitch='+0Hz',boundary='WordBoundary',connect_timeout=12,receive_timeout=25).stream():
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
