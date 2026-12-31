"""Generate independent Piper MP3 cues, seek tables and three language previews.

Run with Python 3.12, numpy 2.2.6, onnxruntime 1.22.1 and lameenc 1.8.1.
Each voice is loaded for inference only. No trained weights are distributed.
"""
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

    for n, prefix in enumerate(['hˈajːa naʕˈudːu, ', 'qˈul. ', 'hˈajːa naʕˈudːu. ', 'ʔˈaktub, '], start=12):
        arr = []
        all_pcm = {}
        for num, word in enumerate(['sˤˈifr', 'sˤˈifrː','sˤˈifru','sˤˈifrun','sˤˈifir','sˈitːa','sˈitːah','sˈitta']):
            full = sentence(prefix + word + '.')
            step = round(hz * .01)
            bins = len(full) // step
            energy = np.abs(full[:bins*step].reshape(-1, step).astype(float)).mean(1)
            envelope = np.convolve(energy, np.ones(4)/4, mode='same')
            target = .56 if n in (12,14) else .36
            score = np.log(envelope + 2) + 26 * (np.arange(bins)/bins - target)**2
            last = min(round((target+.11)*bins),bins - 45)
            first = max(10,round((target-.23)*bins))
            cut = (first + np.argmin(score[first:max(first+1,last)])) * step
            clip = full[cut:].copy()
            fade = np.linspace(0, 1, round(.01 * hz))
            clip[:len(fade)] = np.round(clip[:len(fade)] * fade)
            all_pcm[str(num)] = clip
            arr += [silence(.35), clip]
        (OUT / f'reading-{n}.mp3').write_bytes(encode(np.concatenate(arr), hz))
        np.savez_compressed(OUT / f'reading-{n}.npz', **all_pcm)


render(SPEAKERS[0])
