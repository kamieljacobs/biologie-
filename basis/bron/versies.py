"""Zet ?v=<md5 8> achter oefenen.js, basis.js en basis.css in de pagina's van basis/ (na elke wijziging draaien)."""
import hashlib, os, re
R = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
def h(p): return hashlib.md5(open(os.path.join(R, p), 'rb').read()).hexdigest()[:8]
V = {'../js/oefenen.js': h('../js/oefenen.js'), 'basis.js': h('basis.js'), 'basis.css': h('basis.css')}
for f in ('index.html', 'bouwsteen.html', 'blok.html', 'expert.html'):
    p = os.path.join(R, f); s = open(p).read(); s0 = s
    for naam, v in V.items():
        s = re.sub(re.escape(naam) + r'(\?v=[A-Za-z0-9]+)?"', naam + '?v=' + v + '"', s)
    if s != s0: open(p, 'w').write(s); print('bijgewerkt', f)
