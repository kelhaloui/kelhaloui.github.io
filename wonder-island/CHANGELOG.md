# Wonder Island

## 1.1.1 · 31 December 2026

- Added Arabic vowel marks throughout the game and [recordings page](https://kelhaloui.github.io/wonder-island/sound/?v=1.1.1). The number list now shows each Arabic word alongside the digit from 0 to 100.
- Existing recaps and album entries display the updated Arabic captions. The saved islands, number keys and Piper MP3 files are unchanged.
- Checked all 41 previously saved story captions against the new text, 101 Arabic number labels, MP3 playback and simulated TV controls in Chromium. A physical VIDAA TV was not available for testing.

## 1.1.0 · 31 December 2026

[Play Wonder Island](https://kelhaloui.github.io/wonder-island/?v=1.1.0) · [Listen to the recordings and download MP3s](https://kelhaloui.github.io/wonder-island/sound/)

- Replaced the game’s spoken audio with 507 recordings generated using Piper. Each language has 101 numbers, 27 maths prompts and 41 story lines.
- The game plays prerecorded MP3s. No speech models, microphone, sign-in or external speech service are needed on the TV.
- The listening page includes short counting and star story samples. Select any number, maths prompt or story line to download its own MP3.
- Progress and remote controls are unchanged.

### Voices

The recordings use [Kareem](https://huggingface.co/rhasspy/piper-voices/tree/main/ar/ar_JO/kareem/medium) for Arabic, [Alan](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_GB/alan/medium) for British English and [Tom](https://huggingface.co/rhasspy/piper-voices/tree/main/fr/fr_FR/tom/medium) for French. This is a non-commercial family game. See the linked voice cards for attribution and terms. The models are not included in the game.

### Verification for 1.1.0

Decoded all 507 MP3 ranges and checked levels. Tested both Web Audio and HTML audio, counting, replay, downloads, simulated TV buttons and saved progress in Chromium. The earliest Arabic number readings were selected by ear. A physical VIDAA TV was not available for testing.

## 1.0.0 · 30 December 2026

First TV release. [Play Wonder Island](https://kelhaloui.github.io/wonder-island/?v=1.0.0) or press **6** on [My apps](https://kelhaloui.github.io/).

- Four separate local islands with age-based starting points, automatic saves and a recap. Switch between English, French and Arabic without changing the puzzle.
- Hatch a mystery egg or solve a rescue mission. Explore six places, meet five companions and follow five short mysteries. The mysteries repeat after the last one.
- Ten levels cover counting, comparing, shapes, patterns, length, adding, subtracting, place value, grouping and fractions. Number entry follows a run of successful solo answers.
- Includes 507 synthesised clips generated with eSpeak NG and encoded as MP3s. The app loads the audio for the selected language. Fredoka and Noto Sans Arabic use the SIL Open Font License. The launcher supplies Nunito.
- Same-browser family gifts, two-player puzzles, a treehouse, an album and a parent view.

### Remote controls

Use the displayed number or colour. Pointer clicks also work. Arrow keys are reserved for the TV.

| Screen | Action |
| --- | --- |
| Home | OK to play, 5 for language, 8 for parents and 9 for sound |
| Together | Tell the story. Press OK to reveal the answer, then OK to continue. |
| Solo choices | Red, green and yellow select the matching cards. 1, 2 and 3 select them by position. Blue or 4 replays the question. |
| Solo number entry | Type the answer and press OK. Red removes a digit, yellow opens the menu and blue replays the question. |
| Question | 0 opens the menu outside number entry. 8 makes the question easier and 9 changes the play mode when those controls are shown. |
| Map | Select a numbered place. 7 opens the album, 8 the treehouse and 9 family play. |

In Together mode, a reveal counts as shared practice. It does not count as a correct independent answer. The parent view separates first tries from puzzles completed with help.

Progress belongs to this browser on this device. Clearing its site data removes the islands. No child accounts or names are required.

### Verification

Tested with generated puzzles, simulated remote key events, pointer input, browser reloads, responsive layouts, MP3 decoding, Web Audio and HTML audio playback in Chromium. A physical VIDAA remote and TV were not available for testing.
