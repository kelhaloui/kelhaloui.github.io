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

    pack_dir = Path('wonder-island/sound/piper')
    index = json.loads((pack_dir / 'index.json').read_text())
    previous = index['ar']
    data = [(pack_dir / f'ar{i}.mp3').read_bytes() for i in range(7)]
    settings = [12,7,7,7,7,6,12,6,6,6,6,7]
    for i, n in enumerate(settings):
        key = str(i if i != 11 else 100)
        with np.load(HERE / 'checks' / f'reading-{n}.npz', allow_pickle=False) as record:
            cache[row['track'][key]] = record[{'0': '1', '6': '5'}.get(key, key)]
    entry = index[lg] = {}
    pack = bytearray()
    file_no = 0
    for key, ipa in row['track'].items():
        if ipa in cache:
            clip = encode(np.concatenate((silence(.018), cache[ipa], silence(.055))), hz)
        else:
            j, begin, size = previous[key]
            clip = data[j][begin:begin+size]
        if len(clip) + len(pack) > CAP:
            (OUT / f'{lg}{file_no}.mp3').write_bytes(pack)
            file_no += 1
            pack = bytearray()
        entry[key] = [file_no, len(pack), len(clip)]
        pack.extend(clip)
        if key == '3':
            (OUT / f'{lg}-3.mp3').write_bytes(clip)
    (OUT / f'{lg}{file_no}.mp3').write_bytes(pack)
    assert len(entry) == 169 and file_no == 6
    (OUT / f'{lg}-count.mp3').write_bytes(preview(
        [row['track'][str(i)] for i in range(1, 6)], lambda i: .66))
    (OUT / f'{lg}-stars.mp3').write_bytes(preview(
        row['test'][:4] + [row['track'][k] for k in ['1', '2', '3']] + [row['test'][7]],
        lambda i: 1.3 if i == 3 else (.66 if i >= 5 else .35)))
    (OUT / 'index.json').write_text(json.dumps(index, separators=(',', ':')) + '\n')
    info = json.loads((pack_dir / 'voices.json').read_text())
    for details in info.values():
        details.pop('seconds', None)
    (OUT / 'voices.json').write_text(json.dumps(info, indent=2) + '\n')
    for language, entries in index.items():
        import io
        import soundfile as sf
        folder = OUT if language == 'ar' else pack_dir
        for i in range(info[language]['packs']):
            pack = (folder / f'{language}{i}.mp3').read_bytes()
            seek = 0
            for name, (part, offset, length) in entries.items():
                if part != i:
                    continue
                assert seek == offset
                clip = pack[offset:offset+length]
                audio, rate = sf.read(io.BytesIO(clip), dtype='float32')
                assert np.isfinite(audio).all() and np.std(audio) > .007, (language, name)
                assert .12 < len(audio) / rate < 13, (language, name)
                assert rate == info[language]['sampleRate']
                seek += length
            assert seek == len(pack)
        print('Decoded', len(entries), language, 'cues', flush=True)


render(SPEAKERS[0])
