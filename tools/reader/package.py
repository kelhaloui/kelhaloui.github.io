"""Assemble verified recordings into a directory consumable by I Read."""
import json,shutil,subprocess
from pathlib import Path

prompts=json.loads(Path('tools/reader/text.json').read_text())
guide=json.loads(Path('tools/reader/guide.json').read_text())
dest=Path('read/audio/edge')
dest.mkdir(exist_ok=True,parents=True)
edge={}
count=0
def copy(key,tag,src):
    assert key not in edge
    raw=src.read_bytes()
    assert len(raw)>850 and len(raw)%144==0 and raw[:2]==b'\xff\xf3',src
    edge[key]=tag
    (dest/(tag+'.mp3')).write_bytes(raw)
for i,(key,row) in enumerate(prompts.items()):
    if row['kind']=='audition':continue
    tag=f'{i:04d}'
    voice=Path('tools/stressed')/(tag+'.mp3')
    if not voice.exists():
        voice=Path('tools/read-out')/(tag+'.mp3')
    else:
        count+=1
    copy(key,tag,voice)
print('Card and example recordings',len(edge),'including',count,'with custom endings')
for i,key in enumerate(guide):
    copy(key,f'g{i:02d}',Path('tools/guides')/f'{i:04d}.mp3')
assert len(edge)==1247 and len(guide)==13
js='// Arabic guides and MP3 filenames. Punctuation and vowel marks distinguish readings.\n'
js+='window.ReadGuides='+json.dumps(guide,ensure_ascii=False,indent=1)+';\n'
js+='window.ReadEdge='+json.dumps(edge,ensure_ascii=False,indent=1)+';\n'
Path('read/audio/edge.js').write_text(js)
print('Total',len(edge),'clips,',sum(f.stat().st_size for f in dest.glob('*.mp3')),'bytes')
