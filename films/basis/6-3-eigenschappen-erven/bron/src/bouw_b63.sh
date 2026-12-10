#!/bin/sh
# bouwt 6.3; s17 krijgt 1,5 s stilte achter de take (trage beat, script H2)
cd /home/claude/hw
{ sed -n 1,32p engine/scenes.js; echo 'const SCENES = {};'; cat engine/brein.js engine/teken.js engine/extra.js engine/teken_basis.js b63/teken_b63.js b63/scenes_b63.js; } > b63/scenes.js
(cd b63 && python3 film.py) && python3 engine/build_data.py b63 && python3 - <<'P'
import json; p='b63/filmdata.json'; d=json.load(open(p))
for s in d['segments']:
    if s['id']=='s17': s['dur']=round(s['dur']+1.5,2)
json.dump(d,open(p,'w',encoding='utf-8'),ensure_ascii=False); print('s17 +1,5 s')
P
python3 engine/build.py b63 && python3 engine/cuecheck.py b63 b63/scenes_b63.js
