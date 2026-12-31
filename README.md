# My apps

[Open the app menu](https://kelhaloui.github.io/)

Press a colour or number, point at a tile and press OK, or tap the tile. The TV controls pointer movement. The menu remembers the last app opened in this browser tab.

| Remote button | Number key | Opens |
|---|---|---|
| Red | 1 | [Arabic Flashcards](https://kelhaloui.github.io/ayah/270/?v=1.8.0) |
| Green | 2 | [The Star Journey](https://kelhaloui.github.io/quran/?v=2.1.0) |
| Yellow | 3 | [Aerial TV](https://kelhaloui.github.io/aerial-tv/?v=1.3.1) · [v1.3.1 source](https://github.com/kelhaloui/aerial-tv/tree/4f9d4a61d8e046eeb74358aa60f83e2b499c5bbb) |
| Blue | 4 | [I Read Arabic](https://kelhaloui.github.io/read/?v=1.3.0) |
| Fifth tile | 5 | [قصص النبيين](https://kelhaloui.github.io/qisas/?v=1.5.0) · [v1.5.0](qisas/CHANGELOG.md) |
| Sixth tile | 6 | [Wonder Island](https://kelhaloui.github.io/wonder-island/?v=1.4.0) · [v1.4.0](wonder-island/CHANGELOG.md) |
| Check remote | 7 | Test the four colour buttons |

Some TV browsers reserve the colour keys. Press **7** on the app menu to test them without launching an app. The check runs locally and does not record or send key presses.

## Add an app

In `index.html`, copy a tile at the end of the navigation list. Give it a unique ID, an app URL and an illustration. The colour shortcuts correspond to the first four tiles. Keep each number badge in sync with `home.js`. GitHub Pages serves the root of the main branch.

The menu uses its own static assets and leaves the apps’ offline caches alone. Nunito and the Noto Arabic lettering have accompanying font licence files.
