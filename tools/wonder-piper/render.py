"""Verify Piper inference and MP3 encoding for the word three."""
import json
from pathlib import Path
from urllib.request import urlopen
import time
import numpy as np
import onnxruntime as ort
import lameenc

samples = json.loads('[{"v":"ar_JO-kareem-medium","lg":"ar","model":"https://huggingface.co/rhasspy/piper-voices/resolve/main/ar/ar_JO/kareem/medium/ar_JO-kareem-medium.onnx","rate":22050,"scales":[0.5,1,0.333],"ids":[1,0,126,0,14,0,24,0,120,0,14,0,122,0,126,0,14,0,10,0,2]},{"v":"en_GB-alan-medium","lg":"en","model":"https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_GB/alan/medium/en_GB-alan-medium.onnx","rate":22050,"scales":[0.5,1,0.333],"ids":[1,0,126,0,88,0,120,0,21,0,122,0,10,0,2]},{"v":"fr_FR-tom-medium","lg":"fr","model":"https://huggingface.co/rhasspy/piper-voices/resolve/main/fr/fr_FR/tom/medium/fr_FR-tom-medium.onnx","rate":44100,"scales":[0.667,1,0.8],"ids":[1,0,32,0,94,0,35,0,120,0,14,0,10,0,2]}]')
out = Path('rendered')
out.mkdir(exist_ok=True)
for row in samples:
    print('Testing', row['v'], flush=True)
    for attempt in range(3):
        try:
            with urlopen(row['model'] + '?download=true', timeout=90) as f:
                blob = f.read()
            break
        except OSError:
            if attempt == 2:
                raise
            time.sleep(4)
    assert 30000000 < len(blob) < 98000000
    opts = ort.SessionOptions()
    opts.intra_op_num_threads = 2
    s = ort.InferenceSession(blob, opts, providers=['CPUExecutionProvider'])
    ids, scales = row['ids'], row['scales']
    scales[1] = 1.13
    feeds = dict(input=np.array([ids], dtype=np.int64),
                 input_lengths=np.array([len(ids)], dtype=np.int64),
                 scales=np.array(scales, dtype=np.float32))
    a = s.run(None, feeds)[0].ravel()
    assert np.isfinite(a).all() and 0.1*row['rate'] < len(a) < 5*row['rate']
    peak = np.abs(a).max()
    assert peak > 0.0001
    enc = lameenc.Encoder()
    enc.set_channels(1)
    enc.set_in_sample_rate(row['rate'])
    enc.set_bit_rate(96)
    enc.set_quality(2)
    mp3 = enc.encode(np.round(a * (28500 / peak)).astype('<i2').tobytes()) + enc.flush()
    (out / (row['lg'] + '-3.mp3')).write_bytes(mp3)
    print(row['lg'], len(mp3), 'bytes', flush=True)
