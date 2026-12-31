"""Compare two Piper readings of short feedback phrases for Wonder Island."""
import json
from pathlib import Path
import re
import time
from urllib.request import urlopen
import hashlib
import lameenc
import numpy as np
import onnxruntime as ort

HERE = Path(__file__).parent
OUT = Path('rendered')
OUT.mkdir(exist_ok=True)
CAP = 780_000
PACE = 1.13
SPEAKERS = json.loads((HERE / 'voices.json').read_text(encoding='utf-8'))
index = {}
summary = {}


def download(url, lo, hi):
    for attempt in range(4):
        try:
            with urlopen(url + '?download=true', timeout=120) as response:
                blob = response.read(hi + 1)
            if not lo <= len(blob) <= hi:
                raise OSError('Incomplete download')
            return blob
        except OSError:
            if attempt == 3:
                raise
            time.sleep(3 * (attempt + 1))


def encode(pcm, rate):
    enc = lameenc.Encoder()
    enc.set_channels(1)
    enc.set_in_sample_rate(rate)
    enc.set_bit_rate(96 if rate == 22050 else 128)
    enc.set_quality(2)
    mp3 = bytes(enc.encode(pcm.astype('<i2', copy=False).tobytes()) + enc.flush())
    if len(mp3) < 800 or mp3[0] != 255 or (mp3[1] & 224) != 224:
        raise ValueError('MP3 header missing')
    return mp3


def tidy(a, rate):
    if not np.isfinite(a).all() or len(a) < rate * .095 or len(a) > rate * 13:
        raise ValueError('Unexpected duration or samples')
    peak = np.abs(a).max()
    if peak < .0001:
        raise ValueError('Silent clip')
    voiced = np.flatnonzero(np.abs(a) > peak * .002)
    a = a[max(0, voiced[0] - round(.055 * rate)):voiced[-1] + round(.095 * rate)]
    if len(a) < rate * .09:
        raise ValueError('Too little speech')
    a = a * (28500 / peak)
    n = round(.006 * rate)
    ramp = np.linspace(0., 1., n)
    a[:n] *= ramp
    a[-n:] *= ramp[::-1]
    return np.rint(a).astype('<i2')


def render(row):
    lg, hz = row['lg'], row['rate']
    print('Loading', row['v'], flush=True)
    config = json.loads(download(row['model'] + '.json', 500, 1_000_000))
    assert config['audio']['sample_rate'] == hz
    phones = config['phoneme_id_map']
    ort.set_seed(18)
    opt = ort.SessionOptions()
    opt.intra_op_num_threads = 2
    weights = download(row['model'], 30_000_000, 98_000_000)
    fingerprint = hashlib.sha256(weights).hexdigest()
    session = ort.InferenceSession(weights, opt, providers=['CPUExecutionProvider'])
    del weights
    scales = np.array(row['scales'], dtype=np.float32)
    scales[1] = PACE
    cache = {}

    def ids(ipa):
        seq = phones['^'] + phones['_']
        for symbol in ipa:
            seq.extend(phones[symbol])
            seq.extend(phones['_'])
        return seq + phones['$']

    assert ids(row['track']['3']) == row['three']
    if lg == 'ar':
        assert row['track']['3'].count('θ') == 2 and 's' not in row['track']['3']

    def silence(seconds):
        return np.zeros(round(hz * seconds), dtype='<i2')

    def sentence(ipa):
        if ipa not in cache:
            seq = ids(ipa)
            feeds = {'input': np.array([seq], dtype=np.int64),
                     'input_lengths': np.array([len(seq)], dtype=np.int64),
                     'scales': scales}
            if any(i.name == 'sid' for i in session.get_inputs()):
                feeds['sid'] = np.array([0], dtype=np.int64)
            data = session.run(None, feeds)[0].ravel()
            cache[ipa] = tidy(data, hz)
        return cache[ipa]

    def phrase(ipa):
        parts = re.split(r'(?<=[.?!]) +', ipa.strip())
        arrays = []
        for part in parts:
            if arrays:
                arrays.append(silence(.28))
            arrays.append(sentence(part))
        return np.concatenate(arrays)

    def preview(parts, gap):
        data = [silence(.09)]
        for i, part in enumerate(parts):
            if i:
                data.append(silence(gap(i)))
            data.append(phrase(part))
        data.append(silence(.22))
        return encode(np.concatenate(data), hz)

    import soundfile as sf
    import io
    for version in ['C','D']:
        cache.clear()
        pack = bytearray()
        keys = {}
        voice = []
        for key, ipa in row['words'].items():
            praise = key in ('yes','again','total','left','share','found','counted','try','got','together')
            scales[1] = (1.025 if praise else 1.09) if version == 'C' else (1.075 if praise else 1.12)
            scales[0] = .54 if version == 'C' else .64
            scales[2] = .40 if version == 'C' else .52
            a = phrase(ipa)
            t = np.linspace(0, 1, len(a))
            # Add a mild pitch lift on the stressed phrases, easing at the end.
            if praise:
                speed = 1.04 + .089*np.sin(t*np.pi) + .055*np.sin(t*4*np.pi)
                if version=='D':
                    speed += .037 + .035*np.sin(t*5*np.pi)
            else:
                speed = 1.002 + .023*np.sin(t*np.pi)
                if version=='D':
                    speed += .023
            pos = np.cumsum(speed)
            a = np.interp(pos[pos<len(a)], np.arange(len(a)), a)
            if lg == "fr":
                cut = max(0,np.argmax(np.abs(a)>2700)-round(.072*hz))
                a = a[cut:]
            a = np.round(a).astype('<i2')
            mp3 = encode(np.concatenate([silence(.04),a,silence(.09)]),hz)
            decoded,sr = sf.read(io.BytesIO(mp3),dtype='float32')
            assert sr == hz and np.std(decoded) > .008 and .25 < len(decoded)/sr < 10
            keys[key] = [len(pack), len(mp3)]
            pack.extend(mp3)
            voice.extend([a,silence(.4)])
        (OUT / f'{lg}{version}.mp3').write_bytes(pack)
        (OUT / f'{lg}{version}.json').write_text(json.dumps(keys))
        for j in range(0,len(voice),16):
            (OUT / f'{lg}{version}-sample{j//16}.mp3').write_bytes(encode(np.concatenate(voice[j:j+16]),hz))
        print(lg, version, len(pack), len(keys))

for row in SPEAKERS:
    render(row)
