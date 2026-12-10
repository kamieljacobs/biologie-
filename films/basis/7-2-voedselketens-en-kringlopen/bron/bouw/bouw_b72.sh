#!/bin/sh
# bouwt 7.2; s06 heeft 1,6 s ingevoegde stilte na 'Dus waar gaat hij heen?' (in de audio zelf)
cd /home/claude/hw
{ sed -n 1,32p engine/scenes.js; echo 'const SCENES = {};'; cat engine/brein.js engine/teken.js engine/extra.js engine/teken_basis.js b72/teken_b72.js b72/scenes_b72.js; } > b72/scenes.js
(cd b72 && python3 film.py) && python3 engine/build_data.py b72 && python3 engine/build.py b72 && python3 engine/cuecheck.py b72 b72/scenes_b72.js
