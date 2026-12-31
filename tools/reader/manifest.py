import json,subprocess
from pathlib import Path
def git(*args):return subprocess.check_output(['git',*args],text=True).strip()
all_paths=git('diff','--cached','--name-only','95475055d6702b25f1cd61172b35c27ce03fd4da','--','read/').splitlines()
idx={line.split()[3]:line.split()[1] for line in git('ls-files','--stage','read/').splitlines()}
files={path:idx[path] for path in all_paths}
assert len([k for k in files if k.startswith('read/audio/edge/')])==1247
tree=git('write-tree')
trees={'read/audio/edge':git('rev-parse',tree+':read/audio/edge')}
Path('tools/read-manifest.json').write_text(json.dumps({'files':files,'trees':trees},separators=(',',':')))
Path('tools/read-summary.json').write_text(json.dumps({'files':{k:v for k,v in files.items() if not k.endswith('.mp3')},'trees':trees},indent=2))
print('Read files',len(files),'MP3 tree',trees)
