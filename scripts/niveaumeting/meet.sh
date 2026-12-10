#!/bin/bash
# Meet alle themafilms opnieuw (dichtheid, begrippen tegen de Examenatlas, advies per film).
# Gebruik: bash scripts/niveaumeting/meet.sh   → /tmp/niveaumeting/overzicht.json
set -e; R="$(cd "$(dirname "$0")/../.." && pwd)"; U=/tmp/niveaumeting; mkdir -p $U
node -e "
const fs=require('fs');const s=fs.readFileSync('$R/index.html','utf8');
const a=s.indexOf('const HOOFDSTUKKEN');const b=s.indexOf('\n};',a);
eval(s.slice(a,b+3).replace('const HOOFDSTUKKEN','global.H'));
const out=[];for(const[k,v]of Object.entries(H)){ if(['examens','kerndoelen'].includes(k)) continue;
 for(const f of v.films||[]){ const h=f.href; let base=h.endsWith('index.html')?h.replace(/\/index\.html$/,''):h.replace(/\.html$/,'');
  const p=base+'/bron/script.md'; out.push({thema:k==='extra'?f.thema:k,extra:k==='extra',...f,script:fs.existsSync('$R/'+p)?p:null}); } }
fs.writeFileSync('$U/films.json',JSON.stringify(out));"
python3 "$R/scripts/niveaumeting/analyse.py" "$R" $U/films.json $U/metingen.json
python3 "$R/scripts/niveaumeting/score.py" $U/metingen.json "$R" $U/overzicht.json
