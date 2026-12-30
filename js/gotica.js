// Camposanto y convento: arte de ansimuz (GothicVania, CC0) adaptado al motor. Créditos en img/CREDITOS.txt.
const IMG = {}, NOMBRES = ['huesudo', 'huesudo_sale', 'gata', 'anima', 'anima_grita', 'ardido', 'hereje', 'yegua', 'yegua_quieta', 'demonio', 'demonio_ataca', 'calavera', 'muerte', 'rayo', 'bomba', 'bola', 'cs_cielo', 'cs_montes', 'cs_tumbas', 'cs_suelo', 'cs_cosas', 'cv_fondos', 'cv_columna', 'cv_suelo'];
const imgListas = Promise.all(NOMBRES.map(n => new Promise(r => { const i = IMG[n] = new Image(); i.onload = r; i.onerror = r; i.src = `img/${n}.png`; })));
const pinta = (g, n, ...a) => { const i = IMG[n]; if (i && i.naturalWidth) g.drawImage(i, ...a); };
// Hojas de fotogramas: archivo, primer fotograma, cuántos, medidas a tamaño de mundo, pie y si mira a la izquierda
const hoja = (f, d, n, w, h, ax, ay, izq = 0) => ({ f, d, n, w, h, ax, ay, izq });
const PIEZAS = { rayo: hoja('rayo', 0, 10, 64, 128, 32, 127), bomba: hoja('bomba', 7, 7, 64, 64, 32, 50), calavera: hoja('calavera', 0, 8, 96, 112, 48, 62, 1), bola: hoja('bola', 0, 3, 26, 26, 13, 13) };
const recorta = new Map(), CLARO = { yegua: '#5a7ca8', yegua_quieta: '#5a7ca8', gata: '#c08ae0', anima: '#6fa8b8', anima_grita: '#6fa8b8', demonio: '#6a5a8c', demonio_ataca: '#6a5a8c' }; // borde claro para las figuras oscuras
function pieza(H, i) { const k = H.f + (H.d + i) + H.ay; let e = recorta.get(k); if (!e) { const c = mkCanvas(H.w * 2, H.h * 2), g = c.getContext('2d'); if (H.izq) { g.translate(H.w * 2, 0); g.scale(-1, 1); } pinta(g, H.f, (H.d + i) * H.w * 2, 0, H.w * 2, H.h * 2, 0, 0, H.w * 2, H.h * 2); if (CLARO[H.f]) { const s = mkCanvas(c.width, c.height), q = s.getContext('2d'); q.drawImage(c, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = CLARO[H.f]; q.fillRect(0, 0, c.width, c.height); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-over'; for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) g.drawImage(s, x, y); } recorta.set(k, e = { c, ox: H.izq ? H.w - H.ax : H.ax, oy: H.ay, w: H.w, h: H.h, wa: null }); } return e; }
const deHoja = (sk, A) => { SK[sk] = { hoja: 1, draw: 1 }; AN[sk] = {}; A.dead ||= hoja('muerte', 0, 9, 81, 66, 40, 60); for (const k in A) AN[sk][k] = { n: A[k].n, f: () => ({}), H: A[k] }; };
const H1 = (d, n) => hoja('huesudo', d, n, 44, 52, 22, 51, 1);
deHoja('huesudo', { idle: H1(0, 8), walk: H1(0, 8), wind: H1(5, 2), atk: H1(2, 5), hurt: H1(0, 1), stun: hoja('huesudo_sale', 3, 2, 44, 52, 22, 51, 1), rise: hoja('huesudo_sale', 0, 6, 44, 52, 22, 51, 1), alert: H1(0, 2) });
const H2 = (d, n) => hoja('gata', d, n, 96, 53, 48, 51, 1);
deHoja('gata', { idle: H2(3, 1), walk: H2(0, 4), wind: H2(2, 2), atk: H2(0, 2), hurt: H2(3, 1), stun: H2(3, 1), alert: H2(3, 1) });
deHoja('anima', { idle: hoja('anima', 0, 7, 64, 80, 32, 60, 1), walk: hoja('anima', 0, 7, 64, 80, 32, 60, 1), wind: hoja('anima_grita', 0, 3, 64, 80, 32, 60, 1), atk: hoja('anima_grita', 2, 2, 64, 80, 32, 60, 1), hurt: hoja('anima', 0, 1, 64, 80, 32, 60, 1), stun: hoja('anima', 3, 2, 64, 80, 32, 60, 1) });
const H3 = (d, n) => hoja('ardido', d, n, 57, 60, 28, 57, 1);
deHoja('ardido', { idle: H3(0, 8), walk: H3(0, 8), wind: H3(2, 2), atk: H3(0, 4), hurt: H3(3, 1), stun: H3(6, 2) });
const H4 = (d, n) => hoja('hereje', d, n, 81, 66, 34, 64);
deHoja('hereje', { idle: H4(0, 5), walk: H4(0, 5), wind: H4(5, 6), atk: H4(11, 4), hurt: H4(4, 1), stun: H4(13, 2) });
deHoja('yegua', { idle: hoja('yegua_quieta', 0, 4, 128, 96, 64, 94, 1), walk: hoja('yegua', 0, 4, 144, 96, 72, 94, 1), wind: hoja('yegua_quieta', 1, 2, 128, 96, 64, 94, 1), atk: hoja('yegua', 0, 4, 144, 96, 72, 94, 1), hurt: hoja('yegua_quieta', 0, 1, 128, 96, 64, 94, 1), stun: hoja('yegua_quieta', 2, 2, 128, 96, 64, 94, 1) });
const H5 = (d, n) => hoja('demonio_ataca', d, n, 240, 192, 160, 176, 1);
deHoja('demonio', { idle: hoja('demonio', 0, 6, 160, 144, 80, 126, 1), walk: hoja('demonio', 0, 6, 160, 144, 80, 126, 1), prepara: H5(0, 6), sopla: H5(6, 4), acaba: H5(10, 1), rugir: hoja('demonio', 0, 6, 160, 144, 80, 126, 1), stun: hoja('demonio', 3, 1, 160, 144, 80, 126, 1) });
AN.yegua.atk.loop = AN.demonio.sopla.loop = 1; LOOP.push('sopla');

// Paisajes por capas
const capa = (f, fn) => { const c = mkCanvas(768, 270); fn(c.getContext('2d')); return { c, f, drift: 0 }; };
Z.camposanto = { name: 'Tras la ermita', amb: '#c9b4cc', tile: ramp('#000022 #14102c #2c1c30 #4c3034 #7c5040 #a87858'), lip: ramp('#3c6410 #81a010 #c8dc50'), dust: '#ff7ad0', img: 'cs', capas: () => [
  capa(0, g => { g.fillStyle = '#2a0024'; g.fillRect(0, 0, 768, 270); for (const x of [0, 384]) pinta(g, 'cs_cielo', x, 0); }),
  capa(.12, g => { for (let x = 0; x < 768; x += 192) pinta(g, 'cs_montes', x, 96); }), capa(.34, g => { g.fillStyle = '#000022'; g.fillRect(0, 236, 768, 40); for (const x of [0, 384]) pinta(g, 'cs_tumbas', x, 120); })] };
Z.convento = { name: 'El convento', amb: '#b9b2cf', tile: ramp('#1b0f2b #2c1c44 #44306a #684c90 #9478b4 #c4a8d8'), lip: ramp('#9478b4 #c4a8d8 #ecd8f4'), dust: '#ffb56b', img: 'cv', capas: () => [
  capa(0, g => { g.fillStyle = '#272638'; g.fillRect(0, 0, 768, 270); }), capa(.3, g => { let x = 0; for (const [a, w] of [[176, 128], [0, 160], [176, 128], [320, 128], [0, 160], [560, 64]]) { pinta(g, 'cv_fondos', a, 0, w, 192, x, 48, w, 192); if (a === 176) pinta(g, 'cv_fondos', a, 0, w, 24, x, 24, w, 24); x += w; } })] };
const COSAS = { arbol: ['cs_cosas', 193, 75, 166, 117], arbolazo: ['cs_cosas', 784, 22, 176, 170], arbol2: ['cs_cosas', 608, 75, 166, 117], parca: ['cs_cosas', 530, 117, 63, 75], cruces: ['cs_cosas', 372, 127, 77, 65], cruzG: ['cs_cosas', 59, 152, 27, 40], losa: ['cs_cosas', 157, 154, 19, 38], losa2: ['cs_cosas', 19, 155, 21, 37], losa3: ['cs_cosas', 109, 159, 27, 33], mata: ['cs_cosas', 480, 163, 34, 29], columnaG: ['cs_suelo', 224, 48, 32, 96], pilar: ['cv_columna', 0, 0, 114, 190], baranda: ['cv_suelo', 192, 92, 80, 52], puertaG: ['cv_suelo', 288, 16, 32, 64], nicho2: ['cv_suelo', 192, 16, 32, 64] };
PR.cosa = (P, x, y, L, n, k = 1) => { const [f, a, b, w, h] = COSAS[n]; (P.imgs ||= []).push(g => { g.imageSmoothingEnabled = false; pinta(g, f, a, b, w, h, x - w * k / 2 | 0, y - h * k | 0, w * k, h * k); if (n === 'pilar' && y > h) for (let q = y - h; q > 0; q -= 20) pinta(g, f, 34, 60, 46, 20, x - 23, q - 20, 46, 20); }); if (n === 'pilar') for (const s of [-44, 44]) L.push([x + s, y - 84, 56, '#ff8a4a']); if (n === 'baranda') L.push([x + 33, y - 46, 40, '#ffb56b']); if (n === 'nicho2') L.push([x, y - 26, 46, '#ffb56b']); };
// Suelo dibujado con las piezas del pack
function suelos(R) {
  const g = R.fctx, z = Z[R.zone].img, w = R.w, h = R.h, t = R.tiles, sol = (x, y) => { x = clamp(x, 0, w - 1); y = clamp(y, 0, h - 1); return t[y * w + x] === 1; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (t[y * w + x] === 1) {
    const X = x * 16, Y = y * 16, lf = !sol(x - 1, y), rt = !sol(x + 1, y), dn = !sol(x, y + 1); let d = 0; while (d < 4 && sol(x, y - d - 1)) d++; if (y - d <= 0) d = 4; g.clearRect(X, Y, 16, 16); g.fillStyle = z === 'cs' ? '#000022' : '#1b0f2b'; g.fillRect(X, Y, 16, 16);
    const p = (a, b, H = 16) => pinta(g, z + '_suelo', a, b, 16, H, X, Y, 16, H);
    if (z === 'cs') { if (d < 2) p(64 + x % 4 * 16, 64 + d * 16); if (lf) p(16, 64 + Math.min(d, 2) * 16); else if (rt) p(192, 64 + Math.min(d, 2) * 16); }
    else { if (d < 2) p(64 + x % 3 * 16 + (hash(x / 3 | 0, y) > .5 ? 64 : 0), 168 + d * 16); else if (d === 2) p(64 + x % 3 * 16 + (hash(x / 3 | 0, y - 2) > .5 ? 64 : 0), 200, 8); else if (dn) p(48 + x % 2 * 16, 48); else if (hash(x >> 1, y >> 1) > .86) { g.globalAlpha = .35; p(16 + (x & 1) * 16, 112 + (y & 1) * 16); g.globalAlpha = 1; } if (d > 1) { if (lf) p(112, 96 + (y & 1) * 16); else if (rt) p(128, 96 + (y & 1) * 16); } }
  }
  if (z === 'cs') for (let y = 1; y < h; y++) for (let x = 0; x < w; x++) if (t[y * w + x] === 1 && !sol(x, y - 1)) pinta(g, 'cs_suelo', 64 + x % 4 * 16, 55, 16, 9, x * 16, y * 16 - 9, 16, 9);
}
