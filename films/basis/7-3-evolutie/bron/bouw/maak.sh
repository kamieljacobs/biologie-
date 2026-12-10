cd /home/claude/hw
{ sed -n 1,32p engine/scenes.js; echo 'const SCENES = {};'; cat engine/brein.js engine/teken.js engine/extra.js engine/teken_basis.js b73/lib_dieren.js b73/aarde_leen.js b73/teken_b73.js b73/scenes_b73.js; } > b73/scenes.js
(cd b73 && python3 film.py) && python3 engine/build_data.py b73 && python3 engine/build.py b73
