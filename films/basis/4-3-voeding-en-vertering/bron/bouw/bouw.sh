#!/bin/bash
# bouwen 4.3 (vanuit /home/claude/hw)
cd /home/claude/hw
{ sed -n 1,32p /home/claude/biologie-/films/basis/2-1-de-dierlijke-cel/bron/src/scenes.js; echo 'const SCENES = {};'; cat engine/brein.js engine/teken.js engine/extra.js engine/teken_basis.js b43/teken_b43.js b43/scenes_b43.js; } > b43/scenes.js
(cd b43 && python3 film.py) && python3 engine/build_data.py b43 && python3 engine/build.py b43 && python3 engine/cuecheck.py b43 b43/scenes_b43.js
