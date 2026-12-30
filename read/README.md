# أَقْرَأُ بِالْعَرَبِيَّةِ

[Open I Read Arabic](https://kelhaloui.github.io/read/) · [My apps](https://kelhaloui.github.io/) · [Release history](CHANGELOG.md)

Start with one short sound per card (بَ، بِ، بُ). Level 1 has 84 isolated, vowelled sounds. Listen plays just the displayed sound. The header shows the current letter throughout the exercise. Press 5 or select that header letter to hear its name separately. The first activity has no example words, pictures or reverse sides. Then explore letter positions, vowels in different positions, long vowels, sukun, shadda, tanween, blending, picture words, short sentences, alternate shapes and joins, Quranic words and Hafs reading signs. Select the card counter to jump to a card. Open Levels for custom and shuffled practice. The four coloured remote keys, in order, go back a card, go forward, flip, and play the audio. The matching number keys are 1 through 4. Yellow or 3 has no action on Level 1.

With the card focused, press left for the next card in Arabic or right in English. The opposite arrow goes back one card. Up opens Levels and Down reaches the controls. OK flips the card, or plays the sound on Level 1. Back hides an answer, then opens Levels. Select My apps to leave the reader.

## Reading together

* Choose English or العربية in the header. Arabic is the default. The reading material remains in Arabic.
* A star marks a card as mastered. A flag adds it to the review set. Switching readers saves separate choices and progress. This browser’s local storage holds the profiles, so a nickname is sufficient.
* The forms can be viewed separately or together. Alif, dal, dhal, ra, zay and waw do not connect to a following letter. Some forms look alike. A shape on its own is a handwriting sample. To read a still or doubled letter, listen to the combined syllable.
* Level 3 pairs every short vowel with its position in a real word. The isolated form occurs after a letter that breaks the join. The other forms show the start, middle or joined end of a word. All four examples are available in the combined view. Flip to replace the letter with the example. Pictures appear on the reverse for 183 of the 336 Level 3 examples.
* Levels 1–4 use a built-in synthetic male Arabic voice for the front of each card. The 29 names, 84 short vowel sounds and 84 long vowel sounds are included as MP3 clips. Examples and later lessons use synthetic Arabic MP3s made with eSpeak NG. These sound more robotic and may mispronounce words. The browser downloads each group on first use. Speed and automatic playback are optional. Check the synthetic pronunciations with a teacher. Detailed sign cards speak the tip. Learn recitation with a teacher.
* The reader caches its shell in supporting browsers and saves illustrations as they are opened. It shares illustrations, fonts and remote key helpers with the other apps on this site. Each app manages its own cache and settings.

## Sources and maintenance

The Hafs examples in [advanced.js](advanced.js) include chapter and verse references. Their source is the [QPC Hafs text](https://quran.ai/). The examples use Unicode marks with Amiri Quran, including separate code points for the open tanween forms. See the [Madinah conventions](https://bayyin.org/fusha/dabt) and [reading signs](https://quranpedia.app/books/b13896/s26.html). The classroom exercises are separate from the excerpts.

The Naskh and Hafs-style lessons use artwork shaped from [Noto Naskh Arabic](https://kelhaloui.github.io/ayah/270/fonts/OFL-Noto.txt) and [Amiri Quran](https://kelhaloui.github.io/quran/OFL-Amiri.txt). [Nunito](../OFL-Nunito.txt) is the Latin interface typeface. Font licences are the SIL Open Font License 1.1. The picture index in words.js refers to the [270-card collection](https://kelhaloui.github.io/ayah/270/).

Run `node read/tools/verify.cjs` to check card IDs, examples, highlights and both sets of outlines. After changing practice strings run `python read/tools/layout.py` and repeat verification. The generator needs Node, fontTools, brotli, uharfbuzz and the two WOFF2 files at the same relative paths as on the public site. For a release, update version.js, matching query strings in index.html and sw.js, and CHANGELOG.md. Keep a GitHub snapshot branch named releases/read-vX.Y.Z at the release commit. Serve the site over HTTP for testing.

## Audio maintenance

audio/map.js maps prompts to direct MP3 files or on-demand JSON groups. The three original JS banks provide local backup audio for letter prompts. Keep the text keys in sync with the deck. The recordings were generated with a private synthetic voice, trimmed and edited for each prompt. Long sounds reuse the corresponding consonant and extend the vowel. The application ships only the finished clips. Browser speech and the current playback queue stop on navigation.
