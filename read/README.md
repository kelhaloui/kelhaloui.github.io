# أَقْرَأُ بِالْعَرَبِيَّةِ

[Open I Read Arabic](https://kelhaloui.github.io/read/) · [My apps](https://kelhaloui.github.io/) · [Release history](CHANGELOG.md)

Start with one short sound per card (بَ، بِ، بُ). Level 1 has 84 isolated, vowelled sounds. Listen plays just the displayed sound. The header shows the current letter throughout the exercise. Press 5 or select that header letter to hear its name separately. The first activity has no example words, pictures or reverse sides. Then explore letter positions, vowels in different positions, long vowels, sukun, shadda, tanween, blending, picture words, short sentences, alternate shapes and joins, Quranic words and Hafs reading signs. Select the card counter to jump to a card. Open Levels for custom and shuffled practice. The four coloured remote keys, in order, go back a card, go forward, flip, and play the audio. The matching number keys are 1 through 4. Yellow or 3 has no action on Level 1.

With the card focused, press left for the next card in Arabic or right in English. The opposite arrow goes back one card. Up opens Levels and Down reaches the controls. OK flips the card, or plays the sound on Level 1. Back hides an answer, then opens Levels. Select My apps to leave the reader.

## Reading together

* Choose English or العربية in the header. Arabic is the default. The reading material remains in Arabic.
* A star marks a card as mastered. A flag adds it to the review set. Switching readers saves separate choices and progress. This browser’s local storage holds the profiles, so a nickname is sufficient.
* The forms can be viewed separately or together. Alif, dal, dhal, ra, zay and waw do not connect to a following letter. Some forms look alike. A shape on its own is a handwriting sample. To read a still or doubled letter, listen to the combined syllable.
* Level 3 pairs every short vowel with its position in a real word. The isolated form occurs after a letter that breaks the join. The other forms show the start, middle or joined end of a word. All four examples are available in the combined view. Flip to replace the letter with the example. Pictures appear on the reverse for 183 of the 336 Level 3 examples.
* Blue or **4** plays the displayed reading on every level. After flipping a card, it reads the example or the four examples in order. Press **5** to hear the current letter name and **6** for a short exercise guide in Arabic. With automatic playback enabled, revealing an example also plays it. The sound and reading speed settings apply to every recording.
* Arabic readings are bundled with the app. They use the original 197 edited phonics and name recordings plus 1,247 Edge TTS recordings by Hamed for examples, later lessons, tips and guides. A device voice is only a fallback if a file cannot be played. Sign cards teach the rule. These are synthetic teaching aids. Check pronunciations with a teacher and learn recitation with a qualified reader.
* The reader caches its shell in supporting browsers and saves illustrations as they are opened. It shares illustrations, fonts and remote key helpers with the other apps on this site. Each app manages its own cache and settings.

## Sources and maintenance

The Hafs examples in [advanced.js](advanced.js) include chapter and verse references. Their source is the [QPC Hafs text](https://quran.ai/). The examples use Unicode marks with Amiri Quran, including separate code points for the open tanween forms. See the [Madinah conventions](https://bayyin.org/fusha/dabt) and [reading signs](https://quranpedia.app/books/b13896/s26.html). The classroom exercises are separate from the excerpts.

The Naskh and Hafs-style lessons use artwork shaped from [Noto Naskh Arabic](https://kelhaloui.github.io/ayah/270/fonts/OFL-Noto.txt) and [Amiri Quran](https://kelhaloui.github.io/quran/OFL-Amiri.txt). [Nunito](../OFL-Nunito.txt) is the Latin interface typeface. Font licences are the SIL Open Font License 1.1. The picture index in words.js refers to the [270-card collection](https://kelhaloui.github.io/ayah/270/).

Run `node read/tools/verify.cjs` to check card IDs, examples, highlights and both sets of outlines. After changing practice strings run `python read/tools/layout.py` and repeat verification. The generator needs Node, fontTools, brotli, uharfbuzz and the two WOFF2 files at the same relative paths as on the public site. For a release, update version.js, matching query strings in index.html and sw.js, and CHANGELOG.md. Keep a GitHub snapshot branch named releases/read-vX.Y.Z at the release commit. Serve the site over HTTP for testing.

## Audio maintenance

The three original clip maps under `audio/` keep names and isolated short and long vowels as embedded MP3s. `audio/edge.js` maps each remaining prompt to a file in `audio/edge/`. Playback starts in a standard HTML audio element. When a television rejects a data URL or stalls, the reader retries the same MP3 with Web Audio and then a temporary blob URL. The device voice is the last fallback. Changing the card cancels pending attempts. Only clips actually used are cached for offline replay. Browser speech and the current queue stop on navigation.

The additional recordings were created with [edge-tts](https://github.com/rany2/edge-tts) and the ar-SA-HamedNeural voice using the app’s published Arabic prompts. The synthesis process used word timing to retain vowels usually dropped before a pause. No names or progress from profiles are submitted. Run `node read/tools/verify.cjs` when changing the deck to check audio coverage as well as the written cards.
