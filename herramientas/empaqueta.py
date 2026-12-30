#!/usr/bin/env python3
"""Mete los dibujos en js/imagenes.js. Si cambias algo en img/, ejecuta antes alisa.py y luego este.
Así el filtro de pintura funciona también abriendo index.html con doble clic, donde el navegador no deja leer archivos sueltos."""
import base64, json, pathlib
from PIL import Image
R = pathlib.Path(__file__).resolve().parent.parent; Image.MAX_IMAGE_PIXELS = None
t = {'.png': 'image/png', '.webp': 'image/webp'}; d = {}; F = {}
for p in sorted((R / 'img').iterdir()):
    if p.suffix not in t: continue
    q = R / 'build/liso' / (p.stem + '.webp')
    if p.stem.startswith('n_'): F[p.stem] = 1.5  # figuras a tres puntos por unidad
    elif p.suffix == '.png' and q.exists(): F[p.stem] = Image.open(q).width / Image.open(p).width; p = q
    d[p.stem] = f'data:{t[p.suffix]};base64,' + base64.b64encode(p.read_bytes()).decode()
(R / 'js/imagenes.js').write_text('// Generado por herramientas/empaqueta.py a partir de img/. No editar a mano.\nconst FACTOR = ' + json.dumps(F) + ';\nconst DIBUJOS = ' + json.dumps(d, indent=0) + ';\n')
print(len(d), 'imágenes', (R / 'js/imagenes.js').stat().st_size // 1024, 'KB')
