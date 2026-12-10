cd /home/claude/hw
{ sed -n 1,32p engine/scenes.js; echo 'const SCENES = {};'; cat engine/brein.js engine/teken.js engine/extra.js engine/teken_basis.js b62/lib_dieren.js b62/teken_b62.js b62/scenes_b62.js; } > b62/scenes.js
(cd b62 && python3 film.py) && python3 engine/build_data.py b62 && python3 engine/build.py b62
