#!/usr/bin/env python3
"""Pasa el pixel art de img/ a contornos lisos de dibujo 2D y lo deja en build/liso/ (luego lo empaqueta empaqueta.py).
Los fondos, suelos y objetos salen a cuatro veces su tamaño (Scale2x dos veces) y las figuras al doble; las hojas enormes, a 1,5. Necesita numpy, scipy y pillow."""
import pathlib, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
R = pathlib.Path(__file__).resolve().parent.parent
DOBLE = ('pu_', 'sa_', 'al_', 'os_', 'co_', 'to_', 'cs_', 'cv_', 'er_', 'no_')
SUELTOS = {'castillo', 'atrezo', 'campana', 'iconos', 'destellos'}

def epx(a):
    p = np.pad(a, 1, mode='edge'); u, d, l, r = p[:-2, 1:-1], p[2:, 1:-1], p[1:-1, :-2], p[1:-1, 2:]; o = np.repeat(np.repeat(a, 2, 0), 2, 1); k = (u != d) & (l != r)
    for (y, x), (v, h) in {(0, 0): (u, l), (0, 1): (u, r), (1, 0): (d, l), (1, 1): (d, r)}.items(): o[y::2, x::2] = np.where(k & (v == h), v, a)
    return o

def alisa(p):
    im = Image.open(p).convert('RGBA'); a = np.asarray(im).copy(); a[a[..., 3] == 0] = 0
    c, i = np.unique(a.reshape(-1, 4), axis=0, return_inverse=True)
    if len(c) > 56:
        q = Image.fromarray(a).quantize(56, method=Image.Quantize.FASTOCTREE); c = np.array(q.getpalette('RGBA')).reshape(-1, 4); i = np.asarray(q).astype(int)
        vacio = a[..., 3] == 0; c = np.vstack([c, [0, 0, 0, 0]]); i = np.where(vacio, len(c) - 1, i)
    i = i.reshape(a.shape[:2]).astype(np.int16); n = p.stem; doble = n in SUELTOS or n.startswith(DOBLE)
    i = epx(epx(i)) if doble else epx(i)
    if max(i.shape) > 16383: return n + ' (demasiado ancha: se queda como está)'
    h, w = i.shape; col = np.zeros((h, w, 3), np.float32); al = np.zeros((h, w), np.float32); s = np.zeros((h, w), np.float32); sg = 1.9 if doble else 1.75
    for k in np.unique(i):
        q = i == k; ys = np.nonzero(q.any(1))[0]; xs = np.nonzero(q.any(0))[0]; z = np.s_[max(0, ys[0] - 6):ys[-1] + 7, max(0, xs[0] - 6):xs[-1] + 7]
        m = gaussian_filter(q[z].astype(np.float32), sg, truncate=2.6); m *= m; m = m * m * m; A = c[k][3] / 255; s[z] += m; al[z] += m * A
        for j in range(3): col[z][..., j] += m * A * c[k][j]
    s = np.maximum(s, 1e-9); al /= s; col = col / s[..., None] / np.maximum(al, 1e-4)[..., None]; o = np.dstack([col, al * 255]); o[al < .02] = 0
    o = Image.fromarray(np.clip(o + .5, 0, 255).astype('uint8'))
    if not doble and w * h > 1.6e7: o = o.resize((w * 3 // 4, h * 3 // 4), Image.LANCZOS)
    o.save(R / 'build/liso' / (n + '.webp'), quality=74 if w * h > 1.2e7 else 84, alpha_quality=88, method=4)
    return n

if __name__ == '__main__':
    (R / 'build/liso').mkdir(parents=True, exist_ok=True); L = sorted((p for p in (R / 'img').glob('*.png') if not p.stem.startswith('n_')), key=lambda p: -p.stat().st_size)
    if sys.argv[1:]: L = [p for p in L if p.stem in sys.argv[1:]]
    with ProcessPoolExecutor(3) as e: print(len(list(e.map(alisa, L))), 'dibujos alisados')
