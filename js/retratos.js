// Retratos de busto a gran tamaño: rostro en tres cuartos con ojos, párpados y boca animados.
const LUZ = { iris: { ambar: ramp('#3a1a0c #8a4a16 #d98a2c #ffd070'), gris: ramp('#1c2a38 #47647c #86aabb #d2ecf0'), rojo: ramp('#30050c #8d1526 #e34a3a #ffb070'), negro: ramp('#0a0a14 #1c2238 #3a4a6c #86a0c8'), leche: ramp('#6c7c88 #a9b9be #d5e0de #ffffff'), llama: ramp('#7a2008 #e8562a #ffb545 #fff3b8'), verde: ramp('#16281c #3c6444 #7da070 #d0e4a8') } };
const RET = {
  hero: { iris: 'gris', piel: C.skin, ceja: C.black[1], labio: C.red, llora: 1 },
  nina: { iris: 'negro', piel: ramp('#4a4258 #7f7488 #b3a6b0 #d9ccce #efe4e0 #fffaf2'), ceja: C.black[2], labio: ramp('#4a2c40 #7a5064 #a07a88 #c4a0a8'), k: 1.28, nariz: .7, joven: 1 },
  eusebio: { iris: 'verde', piel: C.flesh, ceja: C.stone[4], labio: C.flesh.slice(1, 5), k: .8, nariz: 1.45, viejo: 1, barba: 1, ancho: 5 },
  remedios: { iris: 'llama', piel: C.wax, ceja: C.wax[0], labio: C.wax.slice(0, 4), cera: 1 },
  madreluto: { iris: 'leche', piel: C.skin.slice(0, 5), ceja: C.stone[4], labio: C.skin.slice(0, 4), viejo: 1, k: .92, nariz: 1.2 },
  madre: { iris: 'gris', piel: ramp('#6d5266 #a98892 #d8bcb8 #f2dfd2 #fff4e6 #ffffff'), ceja: C.viol[1], labio: C.red, llora: 2, triste: 1 },
  cargador: { iris: 'rojo', piel: C.flesh, ceja: C.flesh[0], labio: C.flesh.slice(0, 4), k: .74, nariz: 1.6, ancho: 9, furia: 1, barba: 1 },
  campanero: { iris: 'rojo', piel: C.bronze, ceja: C.bronze[0], labio: C.bronze.slice(0, 4), llora: 1, furia: 1, bronce: 1 }
};
const retCache = {};
function retrato(quien, ojo_ = 1, boca = 0) {
  const key = quien + ojo_ + boca; if (retCache[key]) return retCache[key]; const R = RET[quien], P = new Px(128, 148), S = R.piel, n = S.length, id = (x, y) => [x, y], A = R.ancho || 0; P.dth = .4; P.oy = 20; const sm = (p, r, f) => P.poly(smooth(p, 7), r, f || vol);
  // fondo: halo propio de cada figura
  if (quien === 'madre' || quien === 'hero') { }
  if (quien === 'madre') { for (let i = 0; i < 28; i++) { const a = i * 360 / 28; P.poly([dirA(62, 58, a - 4, 42), dirA(62, 58, a, i & 1 ? 54 : 68), dirA(62, 58, a + 4, 42)], C.gold); } P.ell(62, 58, 46, 46, C.gold, (u, v) => { const d = Math.hypot(u, v); return d > .92 ? .95 : d > .84 ? .2 : .5 - v * .3 + Math.sin(Math.atan2(v, u) * 36) * .12; }); }
  // hombros y ropa
  const tela = { hero: C.cloth, nina: C.sack, eusebio: C.sack, remedios: C.robe, madreluto: C.black, madre: C.viol, cargador: S, campanero: C.flesh }[quien];
  if (quien !== 'campanero') P.lim([58, 104], [60, 76], [[0, 13 + A * .8, 14 + A * .8], [1, 10 + A * .7, 11 + A * .6]], S, -.2);
  sm([[2, 128], [8, 112], [30, 101], [48, 96], [76, 96], [98, 102], [116, 114], [122, 134], [60, 140], [0, 138]], tela, ['cargador', 'campanero'].includes(quien) ? null : folds(7, .4));
  if (quien === 'cargador' || quien === 'campanero') { P.ink([[30, 112], [52, 106], [62, 116]], S === C.flesh ? S[1] : C.flesh[1]); P.ink([[96, 112], [78, 106], [66, 116]], C.flesh[1]); P.lim([18, 104], [72, 132], [[0, 5, 5], [1, 5, 5]], C.boot); }
  if (quien === 'hero') { sm([[36, 104], [44, 94], [60, 100], [78, 93], [88, 103], [72, 114], [60, 120], [48, 114]], C.porc, folds(9, .6)); P.ell(62, 112, 5, 6, C.gold); P.ell(62, 112, 3, 4, C.red); P.pt(61, 110, C.white); for (let i = 0; i < 12; i++) P.ell(16 + i * 8.4, 121 - Math.sin(i / 11 * Math.PI) * 5, 1.6, 1.6, C.gold); }
  if (quien === 'hero' || quien === 'madreluto') { const v = quien === 'hero' ? C.veil : C.porc; sm([[30, 26], [58, 12], [82, 22], [90, 40], [92, 64], [96, 98], [86, 112], [80, 96], [36, 96], [26, 118], [10, 116], [18, 78], [22, 46]], v, folds(9, .4)); }
  if (quien === 'madre') sm([[32, 30], [60, 14], [84, 28], [92, 60], [98, 104], [60, 116], [22, 106], [28, 60]], C.viol, folds(8, .4)); if (quien === 'nina') sm([[34, 32], [58, 18], [82, 30], [88, 60], [90, 94], [76, 100], [44, 100], [26, 98], [30, 62]], C.black, folds(12, .5)); if (quien === 'remedios') sm([[24, 50], [36, 20], [58, 0], [84, 24], [94, 56], [98, 100], [70, 112], [28, 110], [20, 82]], C.robe, folds(6, .35));
  if (quien === 'campanero') { sm([[10, 104], [28, 84], [32, 40], [42, 14], [62, 6], [84, 14], [94, 40], [97, 84], [116, 104], [62, 114]], C.bronze, (u, v, x, y) => lit((u - .5) * 1.9, -.1, .75) + (hash(x >> 1, y >> 1) - .5) * .08); for (const y of [22, 26, 92, 97]) P.ink(quad([y > 50 ? 22 : 38, y], [62, y + 7], [y > 50 ? 104 : 88, y], 24), C.bronze[y % 4 ? 1 : 6]); P.lim([52, 4], [74, 4], [[0, 4, 4], [1, 4, 4]], C.bronze); for (let i = 0; i < 9; i++) { P.line(38 + i * 6, 12 + Math.abs(i - 4), 38 + i * 6, 19 + Math.abs(i - 4), C.bronze[1]); } P.ink([[44, 112], [38, 90], [46, 74], [36, 52], [42, 30]], C.ink); P.ink([[45, 112], [39, 90], [47, 74], [37, 52], [43, 30]], C.red[3]); }
  // cráneo y planos del rostro
  const cara = [[41 - A * .6, 46], [46, 33], [61, 27], [75, 32], [80 + A * .3, 45], [79 + A * .4, 55], [82 + A * .5, 63], [79 + A * .7, 76], [71 + A * .5, 87 + A * .2], [64, 91 + A * .3], [55 - A * .3, 87 + A * .2], [47 - A * .7, 77], [41 - A * .7, 62]];
  sm(cara, S, (u, v) => .9 - Math.abs(u - .4) * .5 - Math.max(0, u - .62) * .5 - v * .16); P.atop = true; const mid = Math.floor(n / 2);
   P.ell(52, 70, 8, 6, S, (u, v) => .92 - Math.hypot(u, v) * .16); if (!R.bronce && !R.viejo && !R.furia) for (const [cx, cy, rx, ry] of [[49, 71, 9, 6], [76, 71, 5, 5]]) for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) { const d = Math.hypot(x / rx, y / ry), q = P.get(cx + x, cy + y + P.oy); if (d < 1 && q && BAY[(cy + y & 3) * 4 + (cx + x & 3)] + .5 > d * .9 + .1) P.pt(cx + x, cy + y, (0xff000000 | (q >> 16 & 255) * .84 << 16 | (q >> 8 & 255) * .82 << 8 | Math.min(255, (q & 255) * 1.02)) >>> 0); }
  if (quien === 'nina') for (let i = 0; i < 26; i++) P.pt(44 + hash(i) * 34, 40 + hash(i, 2) * 44, C.white);
  // cuencas
  P.ell(55, 55, 10, 7.4, S, (u, v) => .58 + Math.hypot(u, v) * .26 - v * .05); P.ell(75, 55, 6.4, 6.8, S, (u, v) => .44 + Math.hypot(u, v) * .2);
  // nariz
  const N = R.nariz || 1; P.poly([[67, 47], [69 + 2 * N, 60], [69 + 7 * N, 69], [69 + 5 * N, 73], [66, 73], [66.5, 60]], S, u => .98 - u * .62); P.ell(68, 71, 3 * N, 2.6 * N, S, (u, v) => .86 - v * .3 - u * .2); P.ell(71 + 2.4 * N, 73, 2, 1.1, S.slice(0, 1)); P.ell(66.5, 73.2, 1.7, 1, S.slice(0, 1)); P.line(68, 50, 69.5, 64, S[n - 1]);
  // ojos
  const k = R.k || 1, o = { iris: LUZ.iris[R.iris], piel: S, abre: ojo_, lloro: R.llora, furia: R.furia, triste: R.triste }; ojo(P, id, 55.5, 56, 15 * k, 8.8 * k, { ...o, mira: .18 }); ojo(P, id, 75, 56, 9 * k, 8.2 * k, { ...o, mira: .1, lejos: 1 });
  // cejas
  const cj = R.furia ? 4 : R.triste ? -4 : 0; P.poly(smooth([[46, 47.5 - cj * .4], [54, 43.6], [63, 46.8 + cj], [62.6, 48.6 + cj], [54, 46.4], [46.4, 49 - cj * .4]], 6), R.ceja); P.poly(smooth([[70.6, 47 + cj], [76, 44], [81, 47.4 - cj * .3], [80, 48.6 - cj * .3], [76, 46.2], [71, 48.8 + cj]], 6), R.ceja);
  // boca
  const L = R.labio, ab = boca ? 3.6 : 0; if (ab) sm([[60, 80], [68, 78.6], [75, 80], [72, 84 + ab * .4], [66, 84.6 + ab * .4], [61, 82]], C.ink); if (ab) P.line(63, 80, 73, 80, C.white); P.poly(smooth([[58.6, 80.6], [64, 78], [67.6, 78.8], [71, 77.8], [76, 80.2], [70, 80.8], [64, 81]], 5), L, u => .6 - u * .3); P.poly(smooth([[60, 81.4 + ab], [67, 81.6 + ab], [75, 81 + ab], [71, 85 + ab], [65, 85.4 + ab]], 5), L, (u, v) => .95 - v * .6 - u * .2); if (!ab) P.ink(quad([58.6, 80.8], [67, 82.4], [76, 80.4]), L[0]); P.ell(66, 83.4 + ab, 1.8, .8, L.slice(-1)); P.ell(66.5, 89, 5, 1.2, S, () => .42);
  // edad, barba y castigo
  if (R.viejo) { for (const q of [[[44, 40], [58, 37.6], [74, 40]], [[46, 36], [58, 33.6], [72, 36]], [[46, 64], [51, 67.4], [60, 65]], [[61, 73], [57, 77], [57, 83]], [[77, 72], [79, 77], [77, 82]], [[43, 60], [40.6, 62], [42, 66]], [[43.6, 57], [41, 56.6], [40, 58]], [[52, 82], [50, 86], [53, 89]]]) { P.ink(quad(...q), S[1]); P.ink(quad(...q).map(([x, y]) => [x, y + 1]), S[n - 2]); } }
  if (R.barba) for (let i = 0; i < 210; i++) { const x = 42 + hash(i) * 40, y = 72 + hash(i, 3) * 20; if (y > 86 - Math.abs(x - 64) * .1 - 8 && !(x > 58 && x < 77 && y > 76 && y < 87)) P.line(x, y, x + 1, y + 2, i & 1 ? (quien === 'eusebio' ? C.stone[4] : C.boot[1]) : S[1]); }
  if (R.furia) { P.ink([[64, 44], [66, 50]], S[0]); P.ink([[69, 44], [68, 49]], S[0]); P.ink([[46, 38], [54, 44], [50, 52], [54, 66]], C.red[2]); P.ink([[47, 38], [55, 44], [51, 52], [55, 66]], C.red[4]); }
  if (R.llora) for (const [x, l, q] of [[52, 30, 0], [58, 18, 1], [75, 27, 0], [72, 13, 1]]) { if (q && R.llora < 2) continue; P.ink([[x, 60], [x - .6, 70], [x + (x < 60 ? -1.6 : .6), 60 + l]], C.red[2]); P.ink([[x + 1, 60], [x + .4, 70], [x + (x < 60 ? -.6 : 1.6), 59 + l]], C.red[3]); P.ell(x + (x < 60 ? -1 : 1), 60 + l, 1.5, 2.2, C.red); P.pt(x + (x < 60 ? -2 : 0), 59 + l, C.white); }
  if (R.cera) for (let i = 0; i < 11; i++) { const x = 43 + i * 3.7, l = 8 + hash(i, 6) * 30; P.lim([x, 28 + hash(i) * 6], [x, 34 + l], [[0, 1.6, 1.6], [.8, 1.1, 1.1], [1, 2, 2]], C.wax, .1); }
  P.atop = false;
  // tocados por delante
  if (quien === 'hero') {
    sm([[72, 33], [60, 26], [46, 32], [40, 46], [40, 62], [35, 74], [30, 62], [30, 44], [38, 28], [56, 17], [74, 22]], C.black, folds(5, .5)); P.ink(quad([70, 31], [52, 27], [42, 46], 20), C.black[5]); P.ink(quad([66, 28], [48, 26], [38, 50], 20), C.black[4]);
    const v = [[76, 25], [58, 14], [38, 20], [26, 42], [24, 70], [18, 100], [28, 104], [32, 76], [33, 48], [44, 30], [60, 23]]; sm(v, C.veil, folds(4, .4)); const e = smooth(v, 7).slice(42); e.forEach((q, i) => { P.ell(q[0], q[1], i & 1 ? 1.6 : 1, i & 1 ? 1.6 : 1, C.gold); });
    for (let i = 0; i < 9; i++) { const a = 130 + i * 20 - 10, q = dirA(56, 20, a + 0, 0); } const pe = [[44, 18], [32, 2], [40, -8], [60, -14], [80, -6], [80, 6], [70, 18]]; sm(pe, C.gold, (u, v) => .95 - u * .5); sm([[48, 16], [39, 3], [46, -4], [60, -8], [73, -2], [73, 6], [66, 16]], C.veil.slice(0, 2)); for (let i = 0; i < 6; i++) { const x = 41 + i * 6.6; P.line(57, 18, x, 1 - Math.sin(i / 5 * 3) * 4, C.gold[3]); P.ell(x, 3 - Math.sin(i / 5 * 3) * 4, 2.6, 2.6, C.gold); P.ell(x, 3 - Math.sin(i / 5 * 3) * 4, 1.2, 1.2, C.red); }
    for (let i = 0; i < 9; i++) { const a = i * 40; P.ell(...dirA(39, 58, a, 5), 4.6, 4.2, C.red, (u, v) => .85 - Math.hypot(u, v) * .5 - v * .2 + (hash(i) - .5) * .2); } for (let i = 0; i < 5; i++) P.ell(...dirA(39, 58, i * 72 + 20, 2), 2.6, 2.4, C.red, (u, v) => .95 - v * .5); P.ell(39, 58, 1.4, 1.4, C.red.slice(0, 2));
    P.lim([40, 70], [40, 76], [[0, 1, 1], [1, 2.2, 2.2]], C.gold);
  }
  if (quien === 'nina') { sm([[82, 42], [74, 30], [58, 24], [44, 30], [38, 48], [36, 66], [31, 60], [32, 38], [46, 18], [66, 14], [82, 24]], C.black, folds(6, .5)); for (let i = 0; i < 9; i++) P.poly([[45 + i * 4, 26], [50 + i * 4, 27], [45 + i * 4.2 + hash(i) * 2, 42 + hash(i, 2) * 5]], C.black, u => .3 + u * .5); for (let i = 0; i < 34; i++) P.ell(34 + hash(i, 5) * 48, 16 + hash(i, 6) * 24, .9, .9, C.porc); }
  if (quien === 'eusebio' || quien === 'cargador') { sm([[33 - A * .4, 48], [30 - A * .4, 32], [42, 14], [64, 9], [84, 18], [88 + A * .2, 36], [82, 40], [62, 33], [44, 38]], C.sack, folds(6, .45)); P.lim([32 - A * .4, 42], [86 + A * .2, 38], [[0, 5, 5], [1, 4.6, 4.6]], C.sack, t => Math.sin(t * 40) * .13); }
  if (quien === 'remedios') { const h = [[86, 44], [78, 26], [58, 14], [40, 30], [35, 56], [38, 84], [30, 96], [22, 70], [24, 42], [36, 16], [60, -2], [84, 16], [94, 42], [97, 80], [89, 88]]; sm(h, C.robe, folds(6, .35)); for (let i = 0; i < 5; i++) { const x = 38 + i * 10, y = 10 - Math.sin(i / 4 * 3) * 7; P.lim([x, y + 8], [x, y], [[0, 2.6, 2.6], [1, 2.2, 2.2]], C.wax); flameAt(P, x, y - 1, 1); } }
  if (quien === 'madreluto') { const h = [[84, 34], [72, 22], [56, 20], [42, 30], [36, 50], [34, 84], [22, 112], [14, 104], [22, 62], [28, 34], [46, 14], [70, 10], [86, 22]]; sm(h, C.porc, folds(6, .5)); smooth(h, 7).slice(0, 44).forEach((q, i) => i % 2 && P.ell(q[0], q[1], 1.4, 1.4, C.porc.slice(3))); for (let i = 0; i < 8; i++) P.ell(66 + i * 2, 98 + i * 2.6, 1.8, 1.8, C.red); }
  if (quien === 'madre') { sm([[82, 40], [74, 26], [58, 21], [44, 29], [37, 46], [37, 68], [48, 90], [64, 98], [80, 90], [90, 100], [64, 112], [34, 102], [27, 66], [30, 34], [46, 14], [70, 10], [86, 22], [90, 44]], C.viol, folds(5, .4)); sm([[80, 38], [72, 29], [59, 25], [47, 32], [41, 48], [40, 62], [36, 58], [37, 40], [48, 24], [64, 19], [80, 27]], C.porc, folds(6, .3)); for (let i = 0; i < 5; i++) { const x = 32 + i * 14; P.poly([[x - 2, 104], [x, 126], [x + 2, 104]], C.steel); P.line(x - 5, 104, x + 5, 104, C.gold[4], 2); P.lim([x, 102], [x, 94], [[0, 1.8, 1.8], [1, 2.4, 2.4]], C.gold); } }
  P.rim(.4); P.outline(C.ink); return retCache[key] = P.canvas();
}
