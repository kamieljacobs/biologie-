cd /home/claude/hw
{ cat b41/kop.js; echo 'const SCENES = {};'; cat engine/brein.js engine/teken.js engine/extra.js engine/teken_basis.js b41/teken_b41.js b41/scenes_b41.js; } > b41/scenes.js
(cd b41 && python3 film.py) && python3 engine/build_data.py b41 && python3 engine/build.py b41
