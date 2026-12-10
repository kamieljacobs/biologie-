#!/bin/bash
# bouwen van 4.2 (helper b42): engine/scenes.js ontbreekt in hw/engine, dus de kop komt uit de pilot (alleen lezen)
cd /home/claude/hw
P=/home/claude/biologie-/films/basis/2-1-de-dierlijke-cel/bron/src/scenes.js
{ sed -n 1,32p $P; echo 'const SCENES = {};'; cat engine/brein.js engine/teken.js engine/extra.js b42/lib_anatomie.js engine/teken_basis.js b42/teken_b42.js b42/scenes_b42.js; } > b42/scenes.js
(cd b42 && python3 film.py) && python3 engine/build_data.py b42 && python3 engine/build.py b42
