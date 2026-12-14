# Ned’s Car

A 3D kart racer with two circuits, three difficulty settings and tilt, touch and keyboard controls. Turn a phone or tablet sideways. Drive with the arrow keys or WASD on a computer. Press C to swap camera and P to pause a solo game.

GitHub Pages serves the docs directory. To run locally use `python3 -m http.server 8000 --directory docs`. Motion steering needs a secure context. [Sound and artwork credits](docs/credits.html).

With Node 22 or later, run `node tests/test.mjs && node tests/race.test.mjs && node tests/finish.test.mjs`.
