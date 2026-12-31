from pathlib import Path
import asyncio, edge_tts, importlib.metadata, json, io
from mutagen.mp3 import MP3
out=Path('tools/edge-output')
out.mkdir(exist_ok=True, parents=True)
print('edge-tts', importlib.metadata.version('edge-tts'))
samples=[
 ('ar-SA-HamedNeural', 'وَاحِد، اِثْنَان، ثَلَاثَة. ثَمَانِيَة. ثَلَاثَةَ عَشَرَ. ثَلَاثُونَ. ثَلَاثَةُ أَلْوَاحٍ وَلَوْحَانِ آخَرَانِ. كَمْ لَوْحًا فِي الْمَجْمُوعِ؟ أَحْسَنْتَ! وَجَدْتَ الْجَوَابَ!'),
 ('en-GB-SoniaNeural', 'One, two, three. Three planks and two more. How many in all? You tried again and got it!'),
 ('fr-FR-DeniseNeural', 'Un, deux, trois. Trois planches et deux de plus. Combien en tout ? Tu as réessayé et tu as réussi !'),
 ('ar-SA-ZariyahNeural', 'وَاحِد، اِثْنَان، ثَلَاثَة. ثَمَانِيَة. ثَلَاثَةَ عَشَرَ. ثَلَاثُونَ. ثَلَاثَةُ أَلْوَاحٍ وَلَوْحَانِ آخَرَانِ. كَمْ لَوْحًا فِي الْمَجْمُوعِ؟ أَحْسَنْتَ! وَجَدْتَ الْجَوَابَ!')]
async def main():
 for voice,text in samples:
  try:
   audio=bytearray()
   async for event in edge_tts.Communicate(text,voice,rate='-9%',pitch='+6Hz').stream():
    if event['type']=='audio':audio+=event['data']
   info=MP3(io.BytesIO(audio)).info
   print(voice, len(audio), round(info.length,2), info.sample_rate)
   (out/(voice+'.mp3')).write_bytes(audio)
  except Exception as e:
   print(voice, type(e).__name__, getattr(e,'status',''), str(e).split('url=')[0][:90])
 if not list(out.glob('*.mp3')):raise RuntimeError('No audio generated')
asyncio.run(main())
