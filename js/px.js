// Rasterizador de pixel art: todo el arte del juego se dibuja con esto, sin imágenes externas.
const RAD = Math.PI / 180, TAU = Math.PI * 2;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const hex = h => { const n = parseInt(h.slice(1), 16); return (0xff000000 | (n & 255) << 16 | n & 0xff00 | n >> 16) >>> 0; };
const ramp = s => s.split(' ').map(hex);
const hash = (x, y = 0) => { let n = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
const rng = s => () => (s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9e3779b9 | 0, hash(s, 77));
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16 - .5);
const mkCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

// Luz principal desde arriba a la izquierda más un rebote cálido en el lado opuesto
const lit = (x, y, z) => .1 + .86 * Math.max(0, x * -.46 + y * -.6 + z * .65) + (x > .72 ? (x - .72) * .5 : 0);
class Px {
  constructor(w, h) { this.w = w = Math.ceil(w); this.h = h = Math.ceil(h); this.d = new Uint32Array(w * h); this.atop = false; this.oy = 0; this.S = 1; this.dth = .7; }
  pt(x, y, c) { x = Math.floor(x); y = Math.floor(y) + this.oy; if (x < 0 || y < 0 || x >= this.w || y >= this.h) return; const i = y * this.w + x; if (this.atop && !this.d[i]) return; this.d[i] = c; }
  set(x, y, c) { const S = this.S; if (S === 1) return this.pt(x, y, c); x = Math.floor(x * S); y = Math.floor(y * S); for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) this.pt(x + i, y + j, c); }
  dot(x, y, c) { this.pt(x * this.S, y * this.S, c); }
  get(x, y) { return x < 0 || y < 0 || x >= this.w || y >= this.h ? 0 : this.d[y * this.w + x]; }
  // v en 0..1 elige color de la rampa, con tramado Bayer
  sh(x, y, r, v, dith = this.dth) { if (typeof r === 'number') return this.pt(x, y, r); x = Math.floor(x); y = Math.floor(y); const n = r.length; this.pt(x, y, r[clamp(Math.floor(v * n + BAY[(y & 3) * 4 + (x & 3)] * dith), 0, n - 1)]); }
  rect(x, y, w, h, r, f) { const S = this.S; x = Math.round(x * S); y = Math.round(y * S); w = Math.round(w * S); h = Math.round(h * S); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.sh(x + i, y + j, r, f ? f(i / w, j / h) : 1 - i / w); return this; }
  grad(x, y, w, h, r) { return this.rect(x, y, w, h, r, (u, v) => v); }
  cap(x1, y1, r1, x2, y2, r2, r) { return this.lim([x1, y1], [x2, y2], [[0, r1, r1], [1, r2, r2]], r); }
  // Volumen de sección circular con perfil: [[t, radio delantero, radio trasero], ...]
  lim(a, b, pf, r, o = 0) {
    const S = this.S, x1 = a[0] * S, y1 = a[1] * S, x2 = b[0] * S, y2 = b[1] * S, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || .001, ux = dx / L, uy = dy / L, R = Math.max(...pf.map(q => Math.max(q[1], q[2]))) * S + 1;
    for (let y = Math.floor(Math.min(y1, y2) - R); y <= Math.max(y1, y2) + R; y++) for (let x = Math.floor(Math.min(x1, x2) - R); x <= Math.max(x1, x2) + R; x++) {
      const px = x + .5 - x1, py = y + .5 - y1, al = px * ux + py * uy, sd = px * uy - py * ux, t = clamp(al / L, 0, 1); let i = 0; while (i < pf.length - 2 && t > pf[i + 1][0]) i++;
      const A = pf[i], B = pf[i + 1], q = clamp((t - A[0]) / (B[0] - A[0]), 0, 1), k = q * q * (3 - 2 * q), ro = (sd > 0 ? lerp(A[1], B[1], k) : lerp(A[2], B[2], k)) * S, ov = al < 0 ? al : al > L ? al - L : 0, d = Math.hypot(sd, ov);
      if (d > ro) continue; const n1 = sd / ro, n2 = ov / ro, nx = n1 * uy + n2 * ux, ny = -n1 * ux + n2 * uy, nz = Math.sqrt(Math.max(0, 1 - n1 * n1 - n2 * n2)); this.sh(x, y, r, lit(nx, ny, nz) + (typeof o === 'function' ? o(t, n1) : o));
    } return this;
  }
  ell(cx, cy, rx, ry, r, f) { const S = this.S; cx *= S; cy *= S; rx *= S; ry *= S; for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const u = (x + .5 - cx) / rx, v = (y + .5 - cy) / ry, d = u * u + v * v; if (d <= 1) this.sh(x, y, r, f ? f(u, v) : lit(u, v, Math.sqrt(1 - d))); } return this; }
  poly(p, r, f) {
    const S = this.S; if (S !== 1) p = p.map(q => [q[0] * S, q[1] * S]); let y0 = 1e9, y1 = -1e9; for (const q of p) { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
    for (let y = Math.max(-this.oy, Math.floor(y0)); y <= Math.min(this.h - 1, Math.ceil(y1)); y++) {
      const s = [], yy = y + .5;
      for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; if (a[1] <= yy !== b[1] <= yy) s.push(a[0] + (yy - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); }
      s.sort((a, b) => a - b);
      for (let k = 0; k + 1 < s.length; k += 2) { const a = Math.round(s[k]), b = Math.round(s[k + 1]); for (let x = a; x < b; x++) this.sh(x, y, r, f ? f((x - a) / (b - a || 1), (y - y0) / (y1 - y0 || 1), x, y) : .85 - (x - a) / (b - a || 1) * .7); }
    } return this;
  }
  line(x1, y1, x2, y2, c, th = 1) { const S = this.S; th = Math.max(1, Math.round(th * S)); x1 *= S; y1 *= S; x2 *= S; y2 *= S; const n = Math.ceil(Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1))) || 1; for (let i = 0; i <= n; i++) { const x = lerp(x1, x2, i / n), y = lerp(y1, y2, i / n); for (let a = 0; a < th; a++) for (let b = 0; b < th; b++) this.pt(x + a, y + b, c); } return this; }
  // trazo fino de un téxel siguiendo puntos
  ink(pts, c) { const S = this.S; this.S = 1; for (let i = 0; i + 1 < pts.length; i++) this.line(pts[i][0] * S, pts[i][1] * S, pts[i + 1][0] * S, pts[i + 1][1] * S, c); this.S = S; return this; }
  outline(c) { const { w, h, d } = this, o = d.slice(); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (!d[i] && (x && d[i - 1] || x < w - 1 && d[i + 1] || y && d[i - w] || y < h - 1 && d[i + w])) o[i] = c; } this.d = o; return this; }
  rim(m = .5, R = 255, Gc = 170, B = 130) { const { w, h, d } = this, o = d.slice(); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x, c = d[i]; if (c && (!d[i + 1] || !d[i - w]) && d[i - 1]) { const k = d[i + 1] ? m * .5 : m; o[i] = (0xff000000 | lerp(c >> 16 & 255, B, k) << 16 | lerp(c >> 8 & 255, Gc, k) << 8 | lerp(c & 255, R, k)) >>> 0; } } this.d = o; return this; }
  canvas() { const c = mkCanvas(this.w, this.h); c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(this.d.buffer), this.w, this.h), 0, 0); return c; }
}
// Arco de herradura con dovelas alternas
const herradura = (P, cx, cy, r, g, a, b, k = 11) => { for (let y = Math.floor(cy - r - g); y <= cy + r * .62; y++) for (let x = Math.floor(cx - r - g); x <= cx + r + g; x++) { const dx = x + .5 - cx, dy = y + .5 - cy, d = Math.hypot(dx, dy); if (d < r || d > r + g) continue; const t = (Math.atan2(dy, dx) + Math.PI * 1.5) / TAU * k * 2.6; const j = Math.abs(t - Math.round(t)) < .04 ? -.3 : 0; P.sh(x, y, Math.floor(t) & 1 ? a : b, .75 - dx / r * .2 - dy / r * .15 + j + (d > r + g - 1.5 ? .15 : 0)); } };
const quad = (a, b, c, n = 8) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]]; });
// Arco apuntado: x centro, y base
const ojiva = (x, y, w, h) => [[x - w / 2, y], ...quad([x - w / 2, y - h * .55], [x - w / 2, y - h * .85], [x, y - h]), ...quad([x, y - h], [x + w / 2, y - h * .85], [x + w / 2, y - h * .55]), [x + w / 2, y]];
const medio = (x, y, w, h) => { const r = w / 2, p = [[x - r, y]]; for (let i = 0; i <= 12; i++) p.push([x - Math.cos(i / 12 * Math.PI) * r, y - h + r - Math.sin(i / 12 * Math.PI) * r]); p.push([x + r, y]); return p; };
// Curva cerrada suave (Catmull-Rom) para siluetas orgánicas
const smooth = (p, n = 4) => { const o = [], L = p.length; for (let i = 0; i < L; i++) { const a = p[(i + L - 1) % L], b = p[i], c = p[(i + 1) % L], d = p[(i + 2) % L]; for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; o.push([0, 1].map(m => .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t2 + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t3))); } } return o; };
const vol = (u, v) => lit((u - .5) * 1.7, (v - .5) * 1.3, Math.sqrt(Math.max(.08, 1 - (u - .5) ** 2 * 2.9 - (v - .5) ** 2 * 1.7)));
