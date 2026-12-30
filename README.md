# My apps

[Open the app menu](https://kelhaloui.github.io/)

Use the arrows and OK on a TV remote, click a tile or tap it on a phone. The menu remembers the last app opened in this browser tab.

| Remote button | Number key | Opens |
|---|---|---|
| Red | 1 | [Arabic Flashcards](https://kelhaloui.github.io/ayah/270/) |
| Green | 2 | [The Star Journey](https://kelhaloui.github.io/quran/) |
| Yellow | 3 | [Aerial TV](https://kelhaloui.github.io/aerial-tv/?v=1.2.0) · [v1.2.0 source](https://github.com/kelhaloui/aerial-tv/tree/a17ef1fd937c21b1b2f9e5e683109ca8c748e5e7) |
| Blue | 4 | [I Read Arabic](https://kelhaloui.github.io/read/) |
| Down then OK | 5 | Check remote |
| Select the fifth tile | 6 | [قصص النبيين](https://kelhaloui.github.io/qisas/) · [v1.0.0](qisas/CHANGELOG.md) |

Some TV browsers reserve the colour keys. Select **Check remote** with Down and OK to test them without launching an app. The check runs locally and does not record or send key presses.

## Add an app

In `index.html`, copy a tile at the end of the navigation list. Give it a unique ID, an app URL and an illustration. Arrow navigation discovers all the tiles. The colour shortcuts correspond to the first four tiles. GitHub Pages serves the root of the main branch.

The menu uses its own static assets and leaves the apps’ offline caches alone. Nunito and the Noto Arabic lettering have accompanying font licence files.
