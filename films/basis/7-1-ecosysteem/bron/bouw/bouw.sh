#!/bin/bash
# bouwt film 7.1 uit de werkmap
cd /home/claude/hw
{ sed -n 1,32p engine/scenes.js; echo 'const SCENES = {};'; cat engine/brein.js engine/teken.js engine/extra.js engine/teken_basis.js b71/teken_b71.js b71/scenes_b71.js; } > b71/scenes.js
(cd b71 && python3 film.py) && python3 engine/build_data.py b71 && python3 engine/build.py b71
