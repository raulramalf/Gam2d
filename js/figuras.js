// Personajes: figuras articuladas con anatomía, ropa por capas y luz por píxel.
// Se dibujan en unidades de mundo a doble densidad (2 téxeles por píxel de escenario).
const DEN = 2;
const C = {
  ink: hex('#0d0812'), skin: ramp('#54303c #8d5a58 #c08a78 #e3b99c #f7dfc3 #fff3df'), cloth: ramp('#0f0b17 #1b1526 #2a2139 #3d3150 #564769 #78668a'), veil: ramp('#120c1a #211729 #35263f #503c59 #735a7a'),
  red: ramp('#33060f #5c0c1c #8e1626 #bf2830 #e34a3a #ff8558'), gold: ramp('#3b1f12 #6e4019 #a86f27 #d79d3c #f4cd6c #fff1b5'), steel: ramp('#2a3042 #4d586e #7f90a5 #b3c3ce #e2edf0 #ffffff'),
  boot: ramp('#110b12 #241721 #3d2830 #5c3f41 #84625a'), bone: ramp('#3d2f30 #6d5a4e #a08c72 #cdbb95 #ebdfbd #fffbe4'), robe: ramp('#15111f #252036 #3b3554 #575077 #7b7499 #a5a0bb'), wax: ramp('#6b4a38 #a67e5a #d8b483 #f2d9ab #fff2d2'),
  flesh: ramp('#3b1420 #6a2b33 #9d4f48 #c67a62 #e3a283 #f7cba8'), sack: ramp('#2a1c18 #4d3626 #775738 #a07b50 #c7a272 #e5caa0'), stone: ramp('#1f1d29 #393744 #595766 #7e7b88 #a5a2a8 #cfccc8'), rust: ramp('#25100f #4b211b #753524 #a35231 #cc7c4c'),
  black: ramp('#09070d #15101b #241c2c #372d42 #51445d #74657e'), porc: ramp('#5d4a60 #94808e #c4b2b6 #e6d9d3 #f8f1e8 #ffffff'), flame: [hex('#e8562a'), hex('#ffb545'), hex('#fff3b8')], white: hex('#fff7ea'), blood: hex('#a3122a'),
  viol: ramp('#150b26 #2a173f #45275f #683f85 #9164a9 #bb93ca'), bronze: ramp('#1f1513 #42301f #6e5430 #a08147 #cfae69 #f0da9c #fffadb')
};
const dirA = (x, y, a, l) => [x + Math.sin(a * RAD) * l, y + Math.cos(a * RAD) * l];
const flameAt = (P, x, y, k = 1) => { P.poly(smooth([[x - 1.9 * k, y - 1 * k], [x - .8 * k, y - 4 * k], [x + .4 * k, y - 8 * k], [x + 1.6 * k, y - 3.4 * k], [x + 1.7 * k, y - .6 * k], [x, y + .8 * k]]), C.flame, (u, v) => .1 + v * .95 - Math.abs(u - .5) * .5); };
// marco local: x delante, y abajo, girado con el cuerpo
const local = (o, lean, k = 1) => { const c = Math.cos(lean * RAD), s = Math.sin(lean * RAD); return (x, y) => [o[0] + (x * c - y * s) * k, o[1] + (x * s + y * c) * k]; };
const shape = (P, f, pts, r, fn) => P.poly(smooth(pts.map(q => f(...q))), r, fn || vol);
const folds = (n, amp = .22, ph = 0) => (u, v) => { const w = Math.abs(Math.sin((u * n + ph + v * .35) * Math.PI)); return lit((u - .5) * 1.5, -.1, .8) * .8 + (w * w - .5) * amp * (.35 + v) + .06 - v * .06; };

// Ojo completo: globo, iris con degradado, pupila, brillo, párpados, pliegue y pestañas. Sirve a cualquier tamaño.
function ojo(P, f, x, y, w, h, o = {}) {
  const ab = clamp(o.abre ?? 1, 0, 1), S = P.S, big = h * S > 6, tc = o.triste ? .22 : o.furia ? -.22 : 0, up = t => -Math.sin(Math.pow(t, .82) * Math.PI) * h * .56 * ab + h * .22 * (1 - ab) + (t - .5) * h * (tc * -1.6 - .1), lo = t => Math.sin(t * Math.PI) * h * .4 * (.35 + .65 * ab) + (t - .5) * h * (tc * -.8 - .1), N = big ? 14 : 6, top = [], bot = [], X = t => x + (t - .5) * w;
  for (let i = 0; i <= N; i++) { const t = i / N; top.push(f(X(t), y + up(t))); bot.push(f(X(t), y + lo(t))); }
  if (ab > .25) {
    const M = P.atop, keep = P.d.slice(); P.atop = false; P.poly([...top, ...bot.slice().reverse()], C.porc, (u, v) => .5 + v * .42 - Math.abs(u - .5) * .3); const inside = new Set(); { const Q = new Px(P.w, P.h); Q.S = S; Q.poly([...top, ...bot.slice().reverse()], 1); const [cx, cy] = f(x + w * ((o.mira ?? .12)), y - h * .04), ri = h * .43, B = Math.ceil((ri + 1) * S);
      for (let b = -B; b <= B; b++) for (let a = -B; a <= B; a++) { const px = Math.floor(cx * S) + a, py = Math.floor(cy * S) + b; if (!Q.get(px, py)) continue; const d = Math.hypot(px + .5 - cx * S, py + .5 - cy * S) / (ri * S); if (d > 1) continue; const R = o.iris || LUZ0; if (d > .84 && big) P.pt(px, py, R[0]); else if (d < .42) P.pt(px, py, C.ink); else P.sh(px, py, R, big ? .3 + (b / B) * .5 + Math.sin(Math.atan2(b, a) * 14) * .12 : .55 + b / B * .4, .3); }
      if (big) { P.ell(cx - ri * .34, cy - ri * .42, ri * .27, ri * .27, C.white); P.ell(cx + ri * .36, cy + ri * .4, ri * .13, ri * .13, C.white); } else P.pt(cx * S - 1, cy * S - 1, C.white); }
    if (big && o.lloro) for (let i = 0; i < 4; i++) P.ink([bot[2 + i * 3 % N], [bot[2 + i * 3 % N][0] + (i - 1.5), bot[2 + i * 3 % N][1] - h * .22]], C.red[4]); P.atop = M;
  }
  const L = o.piel || C.skin; if (big) { P.ink(bot, L[1]); P.ink(bot.map(([a, b]) => [a, b + 1]), L[L.length - 1]); P.ink(top.map(([a, b], i) => [a, b - 2.6 - Math.sin(i / N * 3) * 1.4]), L[1]); } P.ink(top, C.ink); if (big) { P.ink(top.map(([a, b]) => [a, b - 1]), C.ink); for (let i = 0; i < 5; i++) { const q = top[o.lejos ? N - i : i]; P.ink([q, [q[0] + (o.lejos ? 2 : -2.4), q[1] - 2.4 + i * .3]], C.ink); } }
}
const LUZ0 = ramp('#1c2a38 #47647c #86aabb #d2ecf0');

// Perfiles anatómicos [t, delante, detrás]
const AN_ = {
  muslo: [[0, 3.7, 3.9], [.3, 3.9, 3.5], [.75, 2.8, 2.5], [1, 2.4, 2.2]], pierna: [[0, 2.3, 2.2], [.28, 1.9, 3], [.6, 1.6, 2.1], [1, 1.35, 1.35]],
  brazo: [[0, 2.5, 2.6], [.35, 2.5, 2.1], [.8, 1.8, 1.9], [1, 1.75, 1.7]], ante: [[0, 1.8, 1.8], [.3, 2.1, 1.9], [.8, 1.35, 1.3], [1, 1.2, 1.2]]
};
const esc = (p, k) => p.map(([t, a, b]) => [t, a * k, b * k]);
function mano(P, h, a, r, k = 1) { const f = local(h, -a, k); shape(P, f, [[-1.5, -1.3], [.2, -1.7], [1.7, -.7], [1.8, 1.2], [.6, 2.3], [-1.3, 1.7]], r); for (let i = 0; i < 3; i++) P.ink([f(-.2, -.5 + i * .85), f(1.6, -.4 + i * .85)], r[1]); }
function pie(P, L, r, k, o = {}) { const [kn, an] = [L[1], L[2]], sh = Math.atan2(an[0] - kn[0], an[1] - kn[1]) / RAD, f = local(an, clamp(-sh, -70, 80) * (o.suelo ? .15 : .75), k); shape(P, f, o.pts || [[-1.7, -2.4], [1.4, -2.4], [2, -.6], [5, .5], [5.6, 1.5], [2, 1.7], [-1, 1.6], [-2.2, 1.5], [-2, -.3]], r); if (!o.desc) { P.ink([f(-2.1, 1.7), f(5.4, 1.7)], C.ink); P.ink([f(-1.6, -1.6), f(1.4, -1.5)], r[r.length - 1]); } }

function rig(P, S, p, ox, oy) {
  const k = S.k || 1, th = S.th * k, sh = S.sh * k, hip0 = [ox + (p.hx || 0) * k, 0];
  const leg = (l, o) => { const a = [hip0[0] + o * k, 0], b = dirA(...a, l[0], th), c = dirA(...b, l[1], sh); return [a, b, c]; };
  const F = leg(p.lF, 1), B = leg(p.lB, -1), low = Math.max(F[1][1], F[2][1], B[1][1], B[2][1], (p.low || 0) * k), dy = oy - 1.7 * k - low - (p.lift || 0) * k;
  for (const L of [F, B]) for (const q of L) q[1] += dy;
  F.suelo = F[2][1] > oy - 4 * k; B.suelo = B[2][1] > oy - 4 * k;
  const hip = [hip0[0], dy], neck = dirA(...hip, 180 - p.lean, S.tor * k), T = local(hip, p.lean, k), sho = T(0, -(S.tor - 2.6));
  const arm = (a, o) => { const s = T(o, -(S.tor - 2.6)), e = dirA(...s, a[0], S.ua * k), h = dirA(...e, a[1], S.fa * k); return [s, e, h]; };
  const AF = arm(p.aF, -(S.sw || 1) * .6), AB = arm(p.aB, (S.sw || 1)), hl = p.lean * .6 + (p.head || 0), head = dirA(...neck, 180 - hl, (S.nk || 5) * k);
  const j = { hip, neck, sho, F, B, AF, AB, head, k, T, H: local(head, hl, k), hl, p };
  j.fw = p.w; S.back && S.back(P, j, p); S.arm(P, AB, j, 1); S.leg(P, B, j, 1); S.leg(P, F, j, 0); S.skirt && S.skirt(P, j, p); S.torso(P, j, p); S.headF(P, j, p);
  if (S.weapon && p.w !== null) S.weapon(P, AF[2], p.w || 0, j, p); S.arm(P, AF, j, 0); S.over && S.over(P, j, p); return j;
}
// Falda con vuelo que sigue las piernas
const falda = (j, len, flare, sway, w = 4) => { const { hip, F, B, k, T } = j, xs = [F[1][0], B[1][0], F[2][0] * .55 + F[1][0] * .45, B[2][0] * .55 + B[1][0] * .45], mn = Math.min(...xs) - flare * k, mx = Math.max(...xs) + flare * .7 * k, y = Math.min(hip[1] + len * k, Math.max(F[2][1], B[2][1]) + 1.2 * k), s = sway * k; return [T(-w, -4), T(w * .95, -4), T(w * 1.25, 1), [lerp(hip[0] + 5 * k, mx, .7), lerp(hip[1], y, .55)], [mx, y - 1.5 * k], [lerp(mn, mx, .66), y - .2 * k], [lerp(mn, mx, .33), y - 1.2 * k], [mn - s, y + .6 * k], [lerp(hip[0] - 5 * k, mn - s * .6, .65), lerp(hip[1], y, .55)], T(-w * 1.35, 1)]; };
const orla = (P, pts, c, c2) => { const q = smooth(pts).slice(16, 29), up = q.map(([x, y]) => [x, y - 1]); P.ink(q, c2); P.ink(up, c); P.ink(q.map(([x, y]) => [x, y - 2.2]), c2); };
const fold = folds(5, .45), SK = {};
const veste = (cA, cM, k = 1) => (P, L, j, b) => { const r = b ? cA.slice(0, -1) : cA; P.lim(L[0], L[1], esc(AN_.brazo, k * j.k), r); P.lim(L[1], L[2], esc(AN_.ante, k * j.k), r); mano(P, L[2], 0, b ? cM.slice(0, -1) : cM, k * j.k * .95); };

// ───── La plañidera
SK.hero = {
  w: 128, h: 108, ox: 60, oy: 94, th: 10.5, sh: 11.5, tor: 15.5, ua: 7.8, fa: 7.6, nk: 5, sw: 2,
  arm(P, L, j, b) { // hombro descubierto, brazal y guante largo
    const r = b ? C.cloth.slice(0, 5) : C.cloth, g = b ? C.steel.slice(0, 4) : C.steel, s = b ? C.skin.slice(0, 5) : C.skin, en = (t, q = 1) => L[q].map((v, i) => lerp(v, L[q + 1][i], t)); P.lim(L[0], L[1], [[0, 2.1, 2.1], [.25, 2.3, 2], [.7, 1.6, 1.7], [1, 1.4, 1.5]], s); P.lim(en(.52, 0), en(.62, 0), [[0, 1.9, 1.9], [1, 1.9, 1.9]], C.red);
    P.lim(L[0], en(.22, 0), [[0, 2.7, 2.7], [1, 2.5, 2.5]], g); P.ink([[L[0][0] - 2, L[0][1] + 1.6], [L[0][0] + 2, L[0][1] + 1.8]], C.gold[4]); P.lim(L[1], L[2], esc(AN_.ante, .84), r); P.lim(en(.3), en(.92), [[0, 1.8, 1.8], [1, 1.4, 1.4]], g); for (const t of [.36, .82]) P.ell(...en(t), .7, .7, C.gold); mano(P, L[2], 0, r, .76);
  },
  leg(P, L, j, b) { // malla ceñida, liga y bota alta con rodillera
    const r = b ? C.cloth.slice(0, 4) : C.cloth.slice(0, 5), q = b ? C.boot.slice(0, 4) : C.boot, g = b ? C.steel.slice(0, 4) : C.steel, en = (n, t) => L[n].map((v, i) => lerp(v, L[n + 1][i], t)); P.lim(L[0], L[1], esc(AN_.muslo, .84), r); P.lim(L[1], L[2], esc(AN_.pierna, .84), q); P.lim(en(0, .74), L[1], [[0, 2.5, 2.4], [1, 2.2, 2.1]], q); P.lim(en(0, .7), en(0, .76), [[0, 2.7, 2.6], [1, 2.7, 2.6]], C.gold);
    P.lim(en(0, .36), en(0, .42), [[0, 2.9, 2.8], [1, 2.8, 2.7]], C.red); P.ell(...L[1], 1.9, 2, g); P.dot(L[1][0] + .4, L[1][1] - .4, C.gold[4]); const f = (t, o) => { const a = L[1], c = L[2], d = Math.hypot(c[0] - a[0], c[1] - a[1]); return [lerp(a[0], c[0], t) + (c[1] - a[1]) / d * o, lerp(a[1], c[1], t) - (c[0] - a[0]) / d * o]; }; for (let i = 0; i < 5; i++) P.ink([f(.3 + i * .13, .2), f(.36 + i * .13, 1.2)], C.sack[4]); pie(P, L, q, .86, { suelo: L.suelo });
  },
  back(P, j, p) {
    const s = p.sway || 0, H = j.H, T = j.T; // mantilla larga de encaje
    const v = [H(-1, -9), H(-5.5, -5), H(-6.2, 2), [...T(-5.8 - s * .5, -11)], [T(-7, -7)[0] - s * .9, T(-7, -7)[1] - s * .15], [T(-8, -1)[0] - s * 1.6, T(-8, -1)[1] - s * .6], [T(-4.4, -1.6)[0] - s * 1.1, T(-4.4, -1.6)[1] - s * .3], T(-2, -7), T(1, -12), H(1, 0)];
    P.poly(smooth(v), C.veil, folds(4, .34, s * .06)); const e = smooth(v).slice(12, 27); e.forEach((q, i) => { if (i % 2) P.dot(q[0] + .4, q[1] - .6, C.veil[4]); }); P.ink(e, C.veil[3]);
  },
  skirt(P, j, p) { // faldón corto, abierto por delante
    const s = p.sway || 0, q = falda(j, 5.5, 1.2, s * .3, 4.2); P.poly(smooth(q), C.cloth, folds(4, .4, s * .03)); orla(P, q, C.gold[4], C.gold[2]); const T = j.T, c = smooth([T(1.2, -2), T(-3.8, -2.4), [T(-6.4, 4)[0] - s * .7, T(-6.4, 4)[1] - s * .2], [T(-8.4, 10)[0] - s * 1.5, T(-8.4, 10)[1] - s * .7], [T(-4.6, 10.6)[0] - s * 1.1, T(-4.6, 10.6)[1] - s * .4], T(-1.4, 4)]); P.poly(c, C.red, folds(3, .5, s * .05)); P.ink(c.slice(10, 28), C.gold[3]);
  },
  torso(P, j) { // corpiño ceñido con placa, escote cerrado y gargantilla
    const T = j.T; shape(P, T, [[-2.8, -1], [-2.1, -5.2], [-3, -9.4], [-3.2, -13.6], [-1, -15.6], [2, -15.2], [3.6, -13], [4.5, -10.6], [3.3, -7.6], [2.2, -5], [3.1, -1]], C.skin); shape(P, T, [[-2.8, -.6], [-2.2, -5.2], [-3.1, -9.4], [-3.2, -12.6], [.4, -13.4], [3.7, -12.8], [4.7, -10.6], [3.4, -7.4], [2.3, -5], [3.2, -.6]], C.cloth);
    P.poly([T(-2.3, -8.4), T(3.5, -7.8), T(2.4, -4.8), T(3, -2.2), T(-2.7, -2.2), T(-2.1, -5.2)], C.red, (u, v) => lit((u - .5) * 1.7, 0, .7) - .06); for (let i = 0; i < 4; i++) { P.ink([T(.2, -7.4 + i * 1.4), T(2.3, -6.8 + i * 1.4)], C.gold[4]); P.ink([T(2.3, -7.4 + i * 1.4), T(.2, -6.8 + i * 1.4)], C.gold[2]); } P.ink([T(-2.4, -8.5), T(3.6, -7.9)], C.gold[4]); P.ink([T(-3.1, -12.5), T(.4, -13.3), T(3.7, -12.7)], C.gold[4]); P.lim(T(-2.4, -12.4), T(3.4, -8.6), [[0, .8, .8], [1, .8, .8]], C.boot);
    P.lim(T(-3, -1.8), T(3.2, -1.8), [[0, 1.2, 1.2], [1, 1.2, 1.2]], C.boot); P.ell(...T(1.8, -1.8), 1.1, 1.1, C.gold); for (let i = 0; i < 6; i++) { const q = T(2.2 + Math.sin(i / 5 * 3.1) * 1.8, -.4 + i * .95); P.dot(...q, C.wax[i % 3 ? 3 : 4]); } const c = T(2.3, 5.6); P.ink([[c[0], c[1] - .8], [c[0], c[1] + 2]], C.gold[4]); P.ink([[c[0] - 1, c[1]], [c[0] + 1, c[1]]], C.gold[4]);
    P.lim(T(.4, -14.6), j.H(.2, 2.6), [[0, 1.6, 1.6], [1, 1.4, 1.5]], C.skin, -.12); P.lim(T(-.9, -15.9), T(1.9, -15.7), [[0, .7, .7], [1, .7, .7]], C.black); P.dot(...T(1.8, -15.2), C.red[4]);
  },
  headF(P, j) {
    const hk = local(j.head, j.hl, j.k * 1.12), H0 = hk, H = (x, y) => H0(-1.6 + (x + 1.8) * (y > -9 ? 1.25 : .98), -3.4 + (y + 4) * .72); // peineta calada
    shape(P, H, [[-1.6, -4], [-5.6, -9.4], [-6.6, -13.4], [-3.4, -16.6], [.6, -16.4], [2.4, -13], [1.2, -8.6], [.6, -4]], C.gold, (u, v) => .95 - u * .5 - v * .25); shape(P, H, [[-1.4, -6], [-4.4, -10], [-5, -13], [-2.9, -14.9], [.2, -14.7], [1.2, -12.4], [.2, -8.6]], C.veil.slice(0, 2));
    for (const [x, y] of [[-4.2, -12.2], [-2.4, -13.8], [-.2, -13.4], [.4, -11]]) { P.ink([H(-1.2, -6), H(x, y)], C.gold[3]); P.ell(...H(x, y), .8, .8, C.gold); } P.ell(...H(-2, -10.6), 1.1, 1.1, C.red); for (let i = 0; i < 6; i++) P.ell(...H(-6 + i * 1.65, -14.4 - Math.sin((i + .4) / 5 * 3) * 2.5), .75, .75, C.gold);
    { const H = H0;
    shape(P, H, [[-3.4, -3.2], [-.6, -5.2], [2.4, -4.6], [3.6, -2.2], [3.5, -.6], [4.5, .9], [3.7, 1.5], [3.8, 2.4], [3.1, 4.1], [1.4, 4.7], [-.8, 3], [-3, 1.4]], C.skin, (u, v) => .98 - Math.abs(u - .62) * .55 - v * .34);
    shape(P, H, [[3.3, -3.6], [1.4, -5.8], [-2, -5.8], [-4.6, -3], [-4.6, 1], [-2.6, 3.2], [-1.2, 1.8], [-1, -.6], [.6, -2.8]], C.black, folds(3, .5)); P.ell(...H(-4.2, 1.6), 2, 2.1, C.black);
    P.ink([H(.7, -1.9), H(2.4, -1.8)], C.black[1]); P.dot(...H(3.6, -1.7), C.black[1]); ojo(P, H, 1.6, -.2, 2.7, 1.8, { abre: j.p.bl > .5 ? 0 : 1 }); if (!(j.p.bl > .5)) { P.dot(...H(3.6, -.7), C.ink); P.dot(...H(3.6, -.2), C.ink); P.dot(...H(4, -.2), C.white); } else P.ink([H(3.3, 0), H(4, 0)], C.ink); P.dot(...H(3.9, 1), C.skin[2]); P.dot(...H(1.6, 1.6), hex('#e8a58f')); P.ink([H(1.3, 1), H(1.2, 3.1)], C.red[3]); P.dot(...H(1.2, 3.6), C.red[4]); P.ink([H(3, 2.3), H(3.8, 2.2)], C.red[2]); P.ink([H(1, 4), H(2.8, 4.3)], C.skin[1]);
    // clavel
    P.ell(...H(-1.6, -2.4), 1.7, 1.6, C.red); P.dot(...H(-1.9, -2.9), C.red[5]); P.dot(...H(-1.2, -2.2), C.red[1]); P.dot(...H(-2.2, -1.9), C.red[1]);
    shape(P, H, [[1.6, -6.3], [-1.5, -7.2], [-5, -5.4], [-6.4, -1], [-6.6, 4], [-4.9, 4.4], [-4.5, 0], [-3.4, -3.4], [-.6, -5.3]], C.veil, folds(3, .4)); P.ink([H(1.6, -6.1), H(-.8, -5.3), H(-3.4, -3.4), H(-4.5, 0), H(-4.8, 4)], C.gold[3]); }
  },
  weapon(P, h, a) {
    const f = local(h, 180 - a), W = (y) => 1.5 - (y > 24 ? (y - 24) * .24 : 0); // hoja con canal, filo y guarda de lazo
    P.poly([f(-1.5, -3), f(-1.3, -25), f(0, -30.5), f(1.3, -25), f(1.5, -3)], C.steel, u => u < .42 ? .95 : u < .56 ? .28 : .62); P.ink([f(-1.3, -4), f(-1.1, -25), f(0, -30)], C.steel[5]);
    P.lim(f(0, -1), f(0, 4), [[0, .8, .8], [1, .7, .7]], C.boot); P.lim(f(-4.6, -2.8), f(4.6, -2.8), [[0, .9, .9], [.5, .6, .6], [1, .9, .9]], C.gold); P.ink([f(4, -2.6), f(3.6, .5), f(.6, 3.6)], C.gold[4]); P.ink([f(-3, -4.2), f(0, -5.2), f(3, -4.2)], C.gold[3]); P.ell(...f(0, 4.8), 1.3, 1.3, C.gold); P.ell(...f(0, -2.8), 1, 1, C.red);
  }
};
// ───── Cirial
const llagas = (P, T, r) => { for (const [a, b, c, d] of r) { P.ink([T(a, b), T(c, d)], C.red[2]); P.ink([T(a, b + .5), T(c, d + .5)], C.red[4]); } };
SK.cirial = {
  w: 140, h: 116, ox: 62, oy: 102, th: 9.5, sh: 10.5, tor: 16.5, ua: 8, fa: 8, nk: 4.4, sw: 2.2,
  arm(P, L, j, b) { const r = b ? C.robe.slice(0, 4) : C.robe; P.lim(L[0], L[1], [[0, 3.2, 3.2], [1, 2.7, 2.9]], r, (t, n) => Math.sin(t * 11) * .06); P.lim(L[1], L[2], [[0, 2.7, 2.8], [.85, 3.2, 4.2], [1, 2.6, 3.8]], r, (t) => Math.sin(t * 9) * .08); P.ell(...L[2], 1.9, 2, C.robe.slice(0, 1)); mano(P, L[2], 0, C.wax, .9); },
  leg(P, L, j, b) { P.lim(L[0], L[1], AN_.muslo, C.robe.slice(0, 3)); P.lim(L[1], L[2], AN_.pierna, C.robe.slice(0, 3)); pie(P, L, C.boot, 1, { suelo: L.suelo }); },
  skirt(P, j, p) { const q = falda(j, 20.5, 3.4, p.sway || 0, 4.6); P.poly(smooth(q), C.robe, folds(6, .55)); orla(P, q, C.wax[2], C.sack[2]); for (let i = 0; i < 4; i++) { const t = q[4][0] - 3 - i * 2.6; P.ink([[t, q[5][1] - 6 + hash(i) * 3], [t + .2, q[5][1] - 2]], C.wax[3]); } },
  torso(P, j, p) {
    const T = j.T, s = p.sway || 0; shape(P, T, [[-4.4, -1], [-4.2, -9], [-4.6, -14], [-1, -16.6], [3, -16], [5, -12], [4.6, -6], [4.4, -1]], C.robe, folds(4, .3)); P.lim(T(-4.4, -2.4), T(4.4, -2.6), [[0, 1.2, 1.2], [1, 1.2, 1.2]], C.sack, (t) => Math.sin(t * 40) * .15); P.ink([T(3, -2), T(3.6, 5), T(3.2, 9)], C.sack[4]); P.ell(...T(3.3, 5), .9, 1.1, C.sack); P.ell(...T(3.2, 9.4), 1, 1.4, C.sack);
    const c = [[-1, -17.4], [3.4, -16.4], [6.6, -11], [6, -7.2], [1, -5.6], [-4, -6], [-7.6 - s * .4, -7.6], [-6.4, -13]]; shape(P, T, c, C.viol, folds(6, .5)); P.ink(smooth(c.map(q => T(...q))).slice(9, 26), C.gold[4]); P.ink([T(1.6, -13), T(1.6, -7.6)], C.gold[4]); P.ink([T(.2, -11.2), T(3.2, -11.2)], C.gold[4]); for (const [a, b] of [[-3, -10], [-4.4, -8.4], [4.4, -10.4], [4.8, -8.4]]) { P.dot(...T(a, b), C.gold[4]); P.dot(...T(a + .5, b + .5), C.gold[2]); } P.ell(...T(2, -15.4), 1, 1, C.gold);
  },
  headF(P, j) {
    const H = j.H; shape(P, H, [[-5.4, 6], [-6, 0], [-5, -6], [-1.6, -12.6], [1, -13], [3.6, -7.4], [5.4, -2], [5.6, 4], [4, 7], [-1, 7.6]], C.robe, folds(3, .4)); shape(P, H, [[-.8, 4.6], [-1.2, -1], [.8, -4.8], [3.8, -3.8], [5, 0], [4.6, 4.4], [2, 6.2]], C.black.slice(0, 2));
    shape(P, H, [[.2, 3.2], [0, -.8], [1.6, -3.8], [3.8, -2.8], [4.6, 0], [4.2, 3.2], [2.4, 4.8]], C.wax); P.ell(...H(1.6, -.4), .9, 1.1, C.ink); P.ell(...H(3.7, -.3), .7, 1, C.ink); P.dot(...H(1.7, -.3), C.flame[1]); P.dot(...H(3.7, -.2), C.flame[1]); P.ink([H(2.2, 2.8), H(3.6, 2.6)], C.wax[0]);
    for (const [x, a, b] of [[.7, .8, 6], [1.8, 1, 3.6], [3.6, .8, 7.4], [2.7, 4, 6.6]]) { P.ink([H(x, a), H(x, b)], C.wax[4]); P.dot(...H(x, b), C.wax[2]); } P.ink([H(1.2, -12.4), H(4, -7), H(5.6, -1.6)], C.robe[5]);
  },
  weapon(P, h, a) {
    const f = local(h, 180 - a); P.lim(f(0, 16), f(0, -26), [[0, .9, .9], [1, .9, .9]], C.gold, (t) => (Math.abs(t * 9 % 1 - .5) < .08 ? -.4 : 0)); for (const y of [-9, -17, 9]) P.ell(...f(0, y), 1.7, 1.4, C.gold); P.ell(...f(0, 16.5), 1.5, 2, C.gold);
    shape(P, f, [[-1.2, -23], [-5.6, -26.6], [-5, -29], [0, -30.4], [5, -29], [5.6, -26.6], [1.2, -23]], C.gold); for (const s of [-1, 1]) { P.ink([f(s * 5, -28), f(s * 7.4, -31), f(s * 5.4, -33)], C.gold[4]); } P.lim(f(0, -29), f(0, -37), [[0, 1.8, 1.8], [1, 1.6, 1.6]], C.wax); P.ink([f(1.4, -36), f(1.8, -31)], C.wax[4]); const q = f(0, -37.6); flameAt(P, q[0], q[1], 1.05);
  }
};
// ───── Flagelante: torso desnudo y castigado
const carne = (kk, r) => (P, L, j, b) => { const c = b ? r.slice(0, 5) : r, k = j.k * kk; P.lim(L[0], L[1], [[0, 2.9 * k, 2.9 * k], [.28, 2.7 * k, 2.3 * k], [.55, 2.5 * k, 2 * k], [1, 1.7 * k, 1.8 * k]], c); P.lim(L[1], L[2], esc(AN_.ante, 1.08 * k), c); const m = (A, B, t, o) => { const d = Math.hypot(B[0] - A[0], B[1] - A[1]); return [lerp(A[0], B[0], t) + (B[1] - A[1]) / d * o * k, lerp(A[1], B[1], t) - (B[0] - A[0]) / d * o * k]; }; P.ink([m(L[0], L[1], .3, -1.4), m(L[0], L[1], .42, .2), m(L[0], L[1], .4, 1.8)], c[2]); P.ink([m(L[1], L[2], .15, .6), m(L[1], L[2], .7, .2)], c[2]); mano(P, L[2], 0, c, k * .95); };
const pecho = (P, T, r, s = 1) => { // pectoral, serratos y abdomen
  P.ink([T(4.2 * s, -9.4), T(2.6 * s, -8.2), T(.2, -8.6)], r[1]); P.ink([T(1.4, -14), T(2, -9)], r[2]); P.ell(...T(2.8 * s, -11.4), 1.9 * s, 1.7, r, (u, v) => .82 - u * .15 - v * .35); P.ink([T(2.6, -7.8), T(2.4, -2)], r[1]); for (let i = 0; i < 3; i++) { P.ink([T(1, -7 + i * 1.8), T(3.8 - i * .2, -6.8 + i * 1.8)], r[1]); P.ink([T(1.2, -6.4 + i * 1.8), T(2, -6.4 + i * 1.8)], r[4]); } for (let i = 0; i < 4; i++) P.ink([T(-2.6 + i * .2, -10.4 + i * 1.6), T(-.4 + i * .1, -9.6 + i * 1.6)], r[2]); P.ink([T(-3.4, -12), T(-2, -8), T(-2.6, -3)], r[2]); };
SK.flag = {
  w: 136, h: 104, ox: 60, oy: 90, th: 10.5, sh: 11, tor: 15, ua: 8.2, fa: 8, nk: 5, sw: 2.4, arm: carne(1, C.flesh),
  leg(P, L, j, b) { const r = b ? C.flesh.slice(0, 4) : C.flesh; P.lim(L[0], L[1], AN_.muslo, r); P.lim(L[1], L[2], AN_.pierna, r); P.ell(L[1][0] + .8, L[1][1], 1.6, 1.8, r); for (let i = 0; i < 4; i++) { const a = L[1].map((v, q) => lerp(v, L[2][q], .45 + i * .13)); P.ink([[a[0] - 1.9, a[1] - .4], [a[0] + 1.9, a[1] + .5]], C.sack[i & 1 ? 2 : 4]); } pie(P, L, r, .95, { suelo: L.suelo, desc: 1 }); },
  skirt(P, j, p) { const q = falda(j, 10, 1.8, p.sway || 0, 3.9); q[5][1] += 3; q[6][1] -= 1.5; P.poly(smooth(q), C.sack, folds(5, .6)); P.ink(smooth(q).slice(15, 30), C.red[1]); P.lim(j.T(-4, -2), j.T(3.9, -2), [[0, 1.3, 1.3], [1, 1.2, 1.2]], C.rust, t => Math.sin(t * 36) * .14); },
  torso(P, j) { const T = j.T; shape(P, T, [[-3.2, -1], [-2.7, -5], [-4.2, -9.6], [-4.4, -13], [-1.6, -16], [2, -15.6], [4.6, -13], [4.9, -10], [3.6, -6], [3.4, -1]], C.flesh); pecho(P, T, C.flesh); llagas(P, T, [[-3.6, -12.4, .4, -10.6], [-3.4, -9, .8, -6.6], [-3, -5.6, 1, -4], [1, -12.6, 4, -10.2]]); P.lim(T(.4, -14), j.H(.2, 2), [[0, 2.2, 2.4], [1, 1.8, 2]], C.flesh, -.1); },
  headF(P, j) { const H = j.H; shape(P, H, [[-4.2, 1], [-4, -3.4], [-1, -5.8], [2.4, -5.2], [4.2, -2], [4.7, .8], [4, 3.6], [1.6, 5.4], [-2, 5], [-4, 3.6]], C.sack, (u, v) => vol(u, v) + Math.sin(u * 8 + v * 11) * .07); P.lim(H(-3.8, 4), H(3.6, 4.6), [[0, .8, .8], [1, .8, .8]], C.rust); P.ink([H(-3.6, 4.6), H(-4.6, 8.4)], C.rust[3]); shape(P, H, [[1.4, -1.8], [4, -1.4], [4.2, .4], [1.6, .2]], C.black.slice(0, 2)); ojo(P, H, 2.8, -.7, 2.2, 1.6, { iris: ramp('#5c0c1c #bf2830 #ff8558'), mira: .1, furia: 1 }); P.ink([H(2.4, 2.4), H(3, 2), H(3.8, 2.5)], C.sack[0]); P.ink([H(2.4, .4), H(2.1, 3.8)], C.red[3]);
    P.lim(H(-4.4, -3.2), H(4, -2.8), [[0, .9, .9], [1, .9, .9]], C.rust, t => Math.sin(t * 30) * .2); for (let i = 0; i < 6; i++) P.ink([H(-4 + i * 1.6, -3.4), H(-5.4 + i * 2.1, -6 - (i & 1) * 1.4)], C.rust[4]); P.ink([H(1, -2.4), H(.6, .4)], C.red[2]); },
  weapon(P, h, a, j, p) { const f = local(h, 180 - a), b = f(0, -7), L = p.whip || 16, e = dirA(...b, a + (p.curl || 0), L), m = dirA(...b, a - (p.curl || 0) * .5, L * .5); P.lim(f(0, 3), b, [[0, .9, .9], [1, 1.1, 1.1]], C.boot); P.ell(...b, 1.3, 1.3, C.steel); const q = quad(b, m, e, Math.round(L / 1.9)); q.forEach((c, i) => { P.ell(c[0], c[1], i & 1 ? 1 : .7, i & 1 ? .7 : 1, C.steel); }); for (let i = 0; i < 10; i++) { const c = dirA(...e, i * 36 + a, 2), d = dirA(...e, i * 36 + a, 4.8), n = dirA(...c, i * 36 + a + 90, .8), o = dirA(...c, i * 36 + a - 90, .8); P.poly([n, d, o], C.steel, () => .7); } P.ell(...e, 2.8, 2.8, C.steel); }
};
// ───── Exhumado: huesos uno a uno
const hueso = (P, a, b, w, r) => { P.lim(a, b, [[0, w * 1.6, w * 1.6], [.18, w * .75, w * .75], [.8, w * .7, w * .7], [1, w * 1.5, w * 1.5]], r); };
SK.exhu = {
  w: 128, h: 100, ox: 58, oy: 88, th: 10, sh: 10.5, tor: 15, ua: 7.8, fa: 7.6, nk: 5.6, sw: 2.8,
  arm(P, L, j, b) { const r = b ? C.bone.slice(0, 4) : C.bone; P.ell(...L[0], 1.8, 1.7, r); hueso(P, L[0], L[1], 1, r); const o = [L[1][0] + 1, L[1][1]]; hueso(P, o, [L[2][0] + .8, L[2][1]], .6, r.slice(0, -1)); hueso(P, L[1], L[2], .7, r); mano(P, L[2], 0, r, .8); },
  leg(P, L, j, b) { const r = b ? C.bone.slice(0, 4) : C.bone; hueso(P, L[0], L[1], 1.15, r); hueso(P, [L[1][0] - .9, L[1][1] + .4], [L[2][0] - .9, L[2][1]], .6, r.slice(0, -1)); hueso(P, L[1], L[2], .9, r); P.ell(L[1][0] + .8, L[1][1], 1.3, 1.4, r); pie(P, L, r, .85, { suelo: L.suelo, desc: 1 }); },
  back(P, j, p) { const T = j.T, s = p.sway || 0; P.poly([T(-3.4, -14.6), T(1, -15), T(0, -4), T(-1, 3), T(-3, .6), [T(-4, 9)[0] - s, T(-4, 9)[1]], T(-5.6, 4), [T(-8, 7)[0] - s * 1.4, T(-8, 7)[1]], T(-7, -2)], C.rust, folds(4, .6)); },
  skirt(P, j) { const T = j.T; shape(P, T, [[-3.8, -3.4], [-1.4, -2.4], [1.4, -2.4], [3.8, -3.2], [3.4, .2], [1.6, 1.8], [.2, .4], [-1.6, 1.8], [-3.4, .2]], C.bone); P.ell(...T(-1.6, -.4), .9, .8, C.ink); P.ell(...T(1.8, -.4), .8, .8, C.ink); P.poly([T(-2.6, -2.8), T(3, -2.8), T(3.4, 2), T(2, 7), T(1, 3.4), T(-.6, 8.6), T(-2, 4)], C.sack.slice(0, 4), folds(3, .6)); },
  torso(P, j) { const T = j.T; for (let i = 0; i < 9; i++) P.ell(...T(-.8 + Math.sin(i * .4) * .5, -2.6 - i * 1.4), 1.1, .75, C.bone); shape(P, T, [[-3.4, -13.6], [0, -14.8], [3.6, -13.4], [4.2, -10], [2.6, -6.6], [-2.4, -6.6], [-4, -10]], C.black.slice(0, 2)); for (let i = 0; i < 5; i++) { const y = -13 + i * 1.6, w = 3.9 - Math.abs(i - 1.6) * .45; P.ink(quad(T(-w, y - .4), T(.6, y + 2.2), T(w, y)), C.bone[4]); P.ink(quad(T(-w, y + .1), T(.6, y + 2.7), T(w, y + .5)), C.bone[2]); } P.lim(T(1.6, -13), T(1.9, -8), [[0, .7, .7], [1, .6, .6]], C.bone); P.lim(T(-3.4, -14), T(3.8, -13.8), [[0, .8, .8], [.5, .6, .6], [1, .8, .8]], C.bone); for (let i = 0; i < 3; i++) P.ell(...T(0, -15.4 - i * 1.2), .95, .7, C.bone); },
  headF(P, j) { const H = j.H; shape(P, H, [[-4.2, -1], [-3.4, -4.4], [0, -5.8], [3.2, -4.6], [4.2, -1.8], [4, .6], [3.4, 1.8], [.6, 2], [-2.4, 1.6]], C.bone); shape(P, H, [[-.8, 1.6], [3.6, 2], [3.5, 4.4], [1.4, 5], [-1, 3.4]], C.bone, (u, v) => .6 - v * .4); P.ell(...H(1, -.8), 1.4, 1.5, C.ink); P.ell(...H(3.6, -.8), .8, 1.3, C.ink); P.dot(...H(1.2, -.7), hex('#9dffd8')); P.dot(...H(1.6, -.7), hex('#4fd8a8')); P.dot(...H(3.6, -.7), hex('#9dffd8')); P.poly([H(2.4, .4), H(3.1, 1.6), H(2, 1.6)], C.ink); for (let i = 0; i < 4; i++) P.ink([H(.6 + i * .85, 2.2), H(.6 + i * .85, 3.6)], C.ink); P.ink([H(.4, 2.9), H(3.6, 2.9)], C.bone[1]); P.ink([H(-1.6, -5), H(-.6, -3.4), H(-1.4, -2)], C.bone[1]); },
  weapon(P, h, a) { const f = local(h, 180 - a); P.poly([f(-1.5, -3), f(-1.7, -12), f(-1, -13), f(-1.6, -21), f(.6, -25), f(1.6, -19), f(1, -15), f(1.6, -14), f(1.5, -3)], C.rust, (u, v, x, y) => (u < .4 ? .9 : .45) + (hash(x >> 1, y >> 1) - .5) * .4); P.lim(f(-4, -2.4), f(4, -2.8), [[0, .9, .9], [1, .7, .7]], C.rust); P.lim(f(0, -2), f(0, 4), [[0, .8, .8], [1, .8, .8]], C.boot); P.ell(...f(0, 4.6), 1.2, 1.2, C.rust); }
};
// ───── Costalero
SK.costal = {
  w: 200, h: 150, ox: 88, oy: 132, k: 1.4, th: 9.6, sh: 9.6, tor: 17, ua: 9.4, fa: 9, nk: 4.6, sw: 4, arm: carne(1.45, C.flesh),
  leg(P, L, j, b) { const k = j.k, r = b ? C.sack.slice(0, 3) : C.sack.slice(0, 5); P.lim(L[0], L[1], esc(AN_.muslo, 1.3 * k), r, t => Math.sin(t * 10) * .06); P.lim(L[1], L[2], [[0, 2.8 * k, 3 * k], [.4, 2.6 * k, 3.6 * k], [1, 1.9 * k, 2 * k]], r, t => Math.sin(t * 12) * .07); for (let i = 0; i < 4; i++) { const a = L[1].map((v, q) => lerp(v, L[2][q], .55 + i * .12)); P.ink([[a[0] - 3 * k, a[1] - 1], [a[0] + 2.4 * k, a[1] + 1]], C.boot[1]); } pie(P, L, C.boot, 1.35 * k, { suelo: L.suelo }); },
  skirt(P, j, p) { const q = falda(j, 9, 1.6, p.sway || 0, 6.4); P.poly(smooth(q), C.sack, folds(5, .5)); P.poly(smooth([j.T(-6.8, -5), j.T(6.6, -5.4), j.T(7, -1), j.T(-6.8, 0)]), C.red, (u, v) => .8 - u * .45 - v * .2 + Math.sin(v * 22) * .12); P.poly([j.T(-5, -1), j.T(-2, -1), j.T(-3, 9), j.T(-5, 7), j.T(-7, 10)], C.red, folds(2, .5)); },
  torso(P, j) { const T = j.T; shape(P, T, [[-6, -3], [-6.4, -9], [-7.6, -13.6], [-4, -18], [2, -18], [6.8, -15], [7.6, -11], [7.4, -6], [6.4, -2.6]], C.flesh); P.ink([T(6.8, -10.4), T(4, -9), T(.6, -9.8)], C.flesh[1]); P.ell(...T(4, -12.4), 3.2 * 1.4, 2.4 * 1.4, C.flesh, (u, v) => .85 - u * .2 - v * .4); P.ell(...T(2.8, -5.6), 4 * 1.4, 3 * 1.4, C.flesh, (u, v) => .72 - u * .2 - v * .35); P.ell(...T(4.8, -5), .8, 1, C.flesh.slice(0, 2)); P.ink([T(-4.6, -14), T(-3, -9), T(-4, -4)], C.flesh[1]); llagas(P, T, [[-5.4, -12, -1, -11], [-5, -8, -1.4, -6.6]]); P.lim(T(-5.6, -15.6), T(5.8, -4), [[0, 1.6, 1.6], [1, 1.5, 1.5]], C.boot, t => Math.abs(t * 7 % 1 - .5) < .12 ? .4 : 0); },
  headF(P, j) { const H = j.H; P.lim(j.T(0, -16), H(0, 1), [[0, 6, 6], [1, 5.4, 5.6]], C.flesh, -.08); shape(P, H, [[-3.4, 3], [-3, -2], [1.6, -3.4], [4.4, -1.6], [4.8, .4], [6, 2], [4.8, 3], [5, 5], [2.8, 6.8], [-1, 6]], C.flesh); P.ink([H(2.2, .2), H(5, .4)], C.flesh[0]); ojo(P, H, 3.3, 1.2, 2.2, 1.5, { iris: ramp('#5c0c1c #bf2830 #ff8558'), piel: C.flesh, furia: 1, mira: .16 }); P.ink([H(3, 3), H(2, 4)], C.flesh[1]); P.ink([H(3, 4.4), H(5, 4.2)], C.flesh[0]); for (let i = 0; i < 8; i++) P.ink([H(1.4 + i * .5, 5), H(1.2 + i * .5, 7.6 + (i & 1))], C.boot[2]);
    shape(P, H, [[-5.6, 0], [-6.4, -3.6], [-3.6, -6.8], [2, -7], [5.6, -4.6], [5.2, -1.4], [1, -1.6]], C.sack, folds(5, .4)); P.lim(H(-5.6, -1.6), H(5.2, -2), [[0, 1.8, 1.8], [1, 1.5, 1.5]], C.sack, t => Math.sin(t * 24) * .12); shape(P, H, [[-5.4, -2], [-3.6, 0], [-4, 6], [-6, 9], [-7.4, 5]], C.sack, folds(3, .5)); },
  weapon(P, h, a) {
    const f = local(h, 180 - a, 1); P.lim(f(0, 10), f(0, -14), [[0, 1.6, 1.6], [1, 2, 2]], C.boot, t => Math.sin(t * 40) * .12); P.poly([f(-9, -12), f(-9.4, -38), f(-6, -42), f(0, -47), f(6, -42), f(9.4, -38), f(9, -12), f(3, -10)], C.stone, (u, v, x, y) => .8 - u * .45 + (hash(x >> 2, y >> 2) - .5) * .22 + (hash(x, y) > .95 ? -.25 : 0)); P.ink([f(-7, -14), f(-7.4, -37), f(0, -44), f(7.4, -37), f(7, -14)], C.stone[1]); P.lim(f(0, -18), f(0, -38), [[0, 1.3, 1.3], [1, 1.3, 1.3]], C.stone.slice(0, 3)); P.lim(f(-4.6, -32), f(4.6, -32), [[0, 1.2, 1.2], [1, 1.2, 1.2]], C.stone.slice(0, 3)); P.ink([f(4, -47 + 6), f(1.5, -30), f(5, -24), f(3, -14)], C.stone[0]); for (const y of [-14, -22]) P.ink([f(-9, y), f(9, y - 1)], C.sack[3]); for (let i = 0; i < 9; i++) P.dot(...f(-8 + i * 1.7, -40 + hash(i) * 6), C.red[2]);
  }
};
// ───── Beata
SK.beata = {
  w: 104, h: 96, ox: 50, oy: 84, th: 7, sh: 6, tor: 13.5, ua: 7, fa: 7, nk: 3.8, sw: 1.6,
  arm(P, L, j, b) { const r = b ? C.black.slice(0, 4) : C.black; P.lim(L[0], L[1], [[0, 3, 3], [1, 2.6, 2.8]], r); P.lim(L[1], L[2], [[0, 2.6, 2.8], [.9, 2.8, 4.4], [1, 2.2, 3.6]], r, t => Math.sin(t * 10) * .09); P.lim(L[1].map((v, i) => lerp(v, L[2][i], .75)), L[2], [[0, 1, 1], [1, .9, .9]], C.skin.slice(0, 4)); mano(P, L[2], 0, C.skin.slice(0, 5), .75); for (let i = 0; i < 3; i++) P.ink([[L[2][0] + .6, L[2][1] + i * .8], [L[2][0] + 3, L[2][1] - 1.4 + i]], C.skin[3]); },
  leg() {},
  back(P, j, p) { const s = p.sway || 0, T = j.T, y = j.hip[1], x = j.hip[0]; P.poly(smooth([T(-3, -14), T(4, -13), [x + 7, y - 4], [x + 8, y + 9], [x + 5 - s, y + 14], [x + 2, y + 10], [x - 1 - s, y + 18], [x - 4 - s, y + 11], [x - 8 - s * 1.5, y + 16], [x - 9 - s, y + 6], T(-8, -6)]), C.black, folds(6, .6, s * .1)); for (let i = 0; i < 5; i++) P.ink([[x - 6 + i * 3, y + 6], [x - 7 + i * 3 - s, y + 12 + hash(i) * 5]], C.black[4]); },
  torso(P, j, p) { const T = j.T, s = p.sway || 0; shape(P, T, [[-4, -2], [-6.4, -9], [-4, -14.6], [1, -15.4], [4.6, -12], [5, -6], [4.2, -1]], C.black, folds(4, .4)); const e = [[-3, -16], [2.6, -15], [6, -10], [4.6, -5], [2.6, -2], [0, -5], [-4.4, -3], [-7.6 - s * .5, -6], [-7, -12]]; shape(P, T, e, C.veil, folds(6, .5)); const q = smooth(e.map(v => T(...v))).slice(10, 32); q.forEach((v, i) => { if (i % 2) P.ink([v, [v[0] - .3, v[1] + 2]], C.veil[3]); }); P.ell(...T(3, -10.6), 1.3, 1.6, C.porc); },
  headF(P, j) { const H = j.H; shape(P, H, [[-5, 4.6], [-5.6, -1], [-3, -6], [1.4, -6.6], [4.2, -4], [4.6, 0], [3.4, 5.6], [-1, 6.6]], C.black, folds(3, .4)); shape(P, H, [[0, 3.4], [-.4, -2], [1.8, -4], [3.9, -2.4], [4.1, -.4], [5.6, 1.4], [4.2, 2], [4.4, 3.2], [2.8, 5]], C.skin.slice(0, 5)); P.ink([H(1.2, -1.4), H(2.6, -1)], C.skin[0]); ojo(P, H, 2, -.3, 2, 1.7, { iris: ramp('#e8562a #ffb545 #fff3b8'), mira: .14 }); P.dot(...H(3.7, -.4), C.ink); P.dot(...H(3.7, 0), C.flame[1]); P.ell(...H(3.2, 3), .9, .9, C.ink); for (const [a, b, c, d] of [[.6, .8, 1.8, 1.4], [.6, 2, 1.8, 3.6], [1.2, -2.6, 3.2, -2.4], [2, 1.2, 2, 2.6]]) P.ink([H(a, b), H(c, d)], C.skin[1]); P.ink([H(1.4, -6.4), H(4, -4), H(4.5, 0), H(3.4, 5.4)], C.black[5]); },
  weapon(P, h, a, j, p) { const [x, y] = h; P.ell(x, y + 1.8, 2.8, 1, C.gold); P.lim([x, y + 1], [x, y - 6], [[0, 1.8, 1.8], [1, 1.6, 1.6]], C.wax); P.ink([[x + 1.4, y - 5], [x + 1.6, y]], C.wax[4]); flameAt(P, x + .2, y - 6.6, 1.5); for (let i = 0; i < 10; i++) { const q = [x - 1.6 - Math.sin(i / 9 * 3) * 2.5, y + 2 + i * 1.3]; P.ell(...q, .7, .7, C.red); } P.ink([[x - 1.6, y + 15], [x - 1.6, y + 19]], C.gold[4]); P.ink([[x - 3, y + 16.4], [x - .2, y + 16.4]], C.gold[4]); }
};
// ───── El Campanero Sordo
SK.camp = {
  w: 330, h: 264, ox: 160, oy: 240, k: 2.5, th: 12.4, sh: 13.4, tor: 21, ua: 11.4, fa: 11, nk: 5.6, sw: 4.6,
  arm(P, L, j, b) { carne(1.28, C.flesh)(P, L, j, b); const k = j.k; for (let i = 0; i < 5; i++) { const a = L[1].map((v, q) => lerp(v, L[2][q], .55 + i * .08)); P.lim([a[0] - 3 * k * .5, a[1] - 2], [a[0] + 3 * k * .5, a[1] + 2], [[0, 1.5, 1.5], [1, 1.5, 1.5]], C.sack); } const e = L[0].map((v, q) => lerp(v, L[1][q], .45)); P.ink([[e[0] - 3, e[1] - 6], [e[0] + 1, e[1]], [e[0] - 1, e[1] + 9]], C.flesh[4]); },
  leg(P, L, j, b) { const k = j.k, r = b ? C.robe.slice(0, 3) : C.robe.slice(0, 5); P.lim(L[0], L[1], esc(AN_.muslo, 1.15 * k), r, (t, n) => Math.sin(t * 12 + n * 2) * .07); P.lim(L[1], L[2], esc(AN_.pierna, 1.3 * k), r, (t, n) => Math.sin(t * 15 + n) * .07); for (let i = 0; i < 5; i++) { const a = L[1].map((v, q) => lerp(v, L[2][q], .45 + i * .11)); P.lim([a[0] - 6, a[1] - 2], [a[0] + 5, a[1] + 2], [[0, 1, 1], [1, 1, 1]], C.sack); } pie(P, L, C.boot, 1.2 * k, { suelo: L.suelo }); },
  back(P, j, p) { const s = (p.sway || 0) * 2, T = j.T; P.poly(smooth([T(-7, -20), T(4, -20.6), T(3, -4), [j.hip[0] - 4, j.hip[1] + 24], [j.hip[0] - 12 - s, j.hip[1] + 46], [j.hip[0] - 20 - s, j.hip[1] + 34], [j.hip[0] - 32 - s * 1.4, j.hip[1] + 48], [j.hip[0] - 36 - s, j.hip[1] + 22], T(-12, -8)]), C.red, folds(6, .6, s * .04)); for (let i = 0; i < 6; i++) P.ink([T(-10 + i * 1.6, -6), [j.hip[0] - 30 + i * 5 - s, j.hip[1] + 22 + hash(i) * 14]], C.red[1]); },
  skirt(P, j, p) { const T = j.T, q = falda(j, 19, 2.6, p.sway || 0, 5.4); q[5][1] += 6; q[6][1] -= 5; P.poly(smooth(q), C.robe, folds(8, .6)); orla(P, q, C.gold[3], C.gold[1]); P.lim(T(-5.6, -3), T(5.6, -3.4), [[0, 5, 5], [1, 4.6, 4.6]], C.boot, (t) => Math.sin(t * 30) * .06); for (let i = 0; i < 5; i++) P.ell(...T(-4.4 + i * 2.2, -3.2), 2, 2, C.bronze); for (let i = 0; i < 3; i++) { const c = T(-3 + i * 2.8, 1.8 + (i & 1)); P.poly([[c[0] - 4, c[1] + 5], [c[0] - 2, c[1] - 4], [c[0] + 2, c[1] - 4], [c[0] + 4, c[1] + 5]], C.bronze); } const r = [T(3, -2), T(4, 5), T(3, 12)]; P.lim(r[0], r[1], [[0, 1.7, 1.7], [1, 1.7, 1.7]], C.sack, t => Math.sin(t * 40) * .2); P.lim(r[1], r[2], [[0, 1.7, 1.7], [1, 1.9, 1.9]], C.sack, t => Math.sin(t * 40) * .2); },
  torso(P, j) { const T = j.T, F = C.flesh; shape(P, T, [[-4.4, -2], [-4.2, -7], [-6.6, -13], [-7, -18], [-3, -22], [3, -22], [7, -18.6], [7.6, -14.4], [5.6, -8], [5, -2]], F); P.ell(...T(4, -15.6), 9.5, 7, F, (u, v) => .86 - u * .2 - v * .42); P.ell(...T(-1.4, -15.4), 7, 6.4, F, (u, v) => .74 - u * .1 - v * .42); P.ink([T(7.2, -12.8), T(4, -12), T(1.4, -13), T(-3.6, -12)], F[1]); P.ink([T(1.4, -19), T(1.8, -13), T(2.6, -3)], F[1]);
    for (let i = 0; i < 4; i++) for (const s of [0, 1]) P.ell(...T(s ? 4.2 : .4, -10.6 + i * 2.2), 4.2 - i * .4, 2.6, F, (u, v) => .8 - u * .25 - v * .42 - s * .1); for (let i = 0; i < 5; i++) P.ink([T(-5.8 + i * .3, -12 + i * 1.7), T(-2.4, -10.6 + i * 1.7)], F[1]); llagas(P, T, [[-4, -18, .4, -14], [3, -10, 6, -7.4], [-3.6, -8, -1, -5.6]]); for (const [a, b] of [[[-6, -20], [4.8, -4]], [[6.4, -19.6], [-4.4, -4]]]) P.lim(T(...a), T(...b), [[0, 2.6, 2.6], [1, 2.6, 2.6]], C.boot, t => Math.abs(t * 9 % 1 - .5) < .1 ? .5 : 0); P.ell(...T(.6, -12.2), 5, 5, C.bronze); P.ell(...T(.6, -12.2), 3, 3, C.red); P.lim(T(0, -20), j.H(0, 2), [[0, 11, 13], [1, 8, 9]], F, -.12); },
  headF(P, j, p) {
    const H = local(j.head, j.hl, 1); shape(P, H, [[-18, 9], [18, 9], [22, 15], [0, 19], [-22, 15]], C.black.slice(0, 2)); const out = [[-25, 15], [-17, 5], [-14.6, -10], [-12, -24], [-6, -31], [0, -32.6], [6, -31], [12, -24], [14.6, -10], [17, 5], [25, 15], [0, 18]];
    shape(P, H, out, C.bronze, (u, v, a, b) => lit((u - .5) * 1.9, -.1, .75) + (hash(a >> 2, b >> 2) - .5) * .09 + (Math.abs(u - .24) < .04 ? .22 : 0)); P.ink(smooth(out.map(q => H(...q))).slice(0, 40), C.bronze[5]);
    for (const [y, w, c] of [[9, 20, 1], [10.6, 21.4, 5], [-10, 14.4, 5], [-8.4, 14.8, 1], [-20, 12.8, 1], [-21, 12.4, 5], [13, 23, 1]]) P.ink(quad(H(-w, y), H(0, y + 3), H(w, y)), C.bronze[c]); for (let i = 0; i < 7; i++) { const x = -11 + i * 3.7; P.ink([H(x, -17.5), H(x, -12)], C.bronze[1]); P.ink([H(x - 1.2, -15.8), H(x + 1.4, -15.8)], C.bronze[1]); }
    for (const s of [-1, 1]) P.lim(H(s * 3, -33), H(s * 2, -39), [[0, 1.8, 1.8], [1, 1.8, 1.8]], C.bronze); P.lim(H(-4, -39.5), H(4, -39.5), [[0, 2.2, 2.2], [1, 2.2, 2.2]], C.bronze);
    // rostro fundido en el bronce
    P.ell(...H(6.6, -.6), 8, 8.6, C.bronze, (u, v) => .78 - u * .3 - v * .25); for (const [x, w] of [[3, 2.4], [10.6, 2]]) { shape(P, H, [[x - w, -2.4], [x, -4], [x + w, -2], [x + w * .6, .6], [x - w * .8, .4]], C.ink); ojo(P, H, x, -1.6, w * 2, 3.4, { iris: ramp('#5c0c1c #e34a3a #ffb070'), piel: C.bronze, furia: 1, mira: .12 }); P.ink([H(x, 1), H(x - .4, 7)], C.red[3]); } P.poly([H(6.4, -2), H(8.8, 2.4), H(5.6, 2.6)], C.bronze, u => .9 - u * .6); shape(P, H, [[4, 5], [7, 4], [10, 5], [9, 8.4], [5, 8.4]], C.ink); for (let i = 0; i < 4; i++) P.dot(...H(5 + i * 1.3, 5), C.bronze[5]);
    if (p.crack) for (const w of [0, .6]) { P.ink([H(-6 + w, 16), H(-2 + w, 4), H(-9 + w, -6), H(-4 + w, -18), H(-7 + w, -27)], w ? C.red[4] : C.ink); P.ink([H(-2 + w, 4), H(3 + w, -9), H(1 + w, -15)], w ? C.red[3] : C.ink); }
  },
  weapon(P, h, a) { const f = local(h, 180 - a, 1); P.lim(f(0, 24), f(0, -76), [[0, 2.6, 2.6], [1, 3, 3]], C.rust, (t, n) => (Math.sin(t * 90 + n * 2) > .6 ? .16 : 0)); for (let i = 0; i < 5; i++) P.lim(f(-3.4, -10 - i * 13), f(3.4, -12 - i * 13), [[0, 1.7, 1.7], [1, 1.7, 1.7]], C.steel); shape(P, f, [[-4, -68], [-9, -78], [-14, -92], [-12, -100], [0, -104], [12, -100], [14, -92], [9, -78], [4, -68]], C.bronze); P.ink([f(-10, -80), f(0, -77), f(10, -80)], C.bronze[1]); P.ink([f(-14, -93), f(0, -90), f(14, -93)], C.bronze[1]); P.ink([f(-13.6, -94.6), f(0, -91.4), f(13.6, -94.6)], C.bronze[6]); P.lim(f(0, -100), f(0, -110), [[0, 6, 6], [1, 3, 3]], C.bronze); for (let i = 0; i < 12; i++) P.ell(...f(-9 + hash(i) * 18, -86 - hash(i, 3) * 16), 1, 1.4, C.red); }
};
// ───── Poses. Ángulos: 0 abajo, 90 delante, 180 arriba
const BASE = { lean: 3, head: 0, aF: [18, 55], aB: [-12, 14], lF: [12, -4], lB: [-12, -18], w: 62, sway: 1, lift: 0, hx: 0 };
const mix = (a, b, t) => { const o = {}; for (const k in { ...a, ...b }) { const x = k in a ? a[k] : BASE[k] ?? 0, y = k in b ? b[k] : BASE[k] ?? 0; o[k] = Array.isArray(x) ? x.map((v, i) => lerp(v, y[i], t)) : x === null || y === null ? null : typeof x === 'number' ? lerp(x, y, t) : x; } return o; };
const keys = (...ks) => t => { let i = 0; while (i < ks.length - 2 && t > ks[i + 1][0]) i++; const a = ks[i], b = ks[i + 1], u = clamp((t - a[0]) / (b[0] - a[0]), 0, 1); return mix({ ...BASE, ...a[1] }, { ...BASE, ...b[1] }, u * u * (3 - 2 * u)); };
const sn = (t, o = 0) => Math.sin((t + o) * TAU);
const runPose = (t, amp, lean, arm) => ({ ...BASE, lean, lF: [sn(t) * amp + 6, sn(t) * amp + 6 - 25 - sn(t, .28) * 32], lB: [sn(t, .5) * amp + 6, sn(t, .5) * amp + 6 - 25 - sn(t, .78) * 32], aB: [sn(t) * 40, sn(t) * 40 + 45], ...arm, lift: Math.abs(sn(t)) * 1.5 });
const KNEEL = { lF: [82, 2], lB: [8, -84], lean: 8 };
const swing = (n0, a, b, c = b) => ({ n: 22, f: keys([0, {}], [.28, a], [.36, a], [.5, b], [.68, c], [1, {}]) });
const AN = {};
AN.hero = {
  idle: { n: 12, f: t => ({ ...BASE, lean: 3 + sn(t) * .9, bl: t > .6 && t < .68 ? 1 : 0, aF: [16 + sn(t) * 2, 40], w: 48 + sn(t) * 2, sway: 1.5 + sn(t) * 1.5 }) },
  run: { n: 16, f: t => runPose(t, 46, 15, { aF: [-34 + sn(t, .5) * 14, -12], w: -62, sway: 9 + sn(t * 2) * 2 }) },
  // at recorre el arco completo del salto: impulso, ápice y caída
  jump: { n: 16, f: keys([0, { lean: 12, lF: [24, 0], lB: [-30, -40], aF: [-40, 0], aB: [60, 100], w: -50, sway: -3 }], [.3, { lean: 10, lF: [66, -14], lB: [-16, -50], aF: [-30, 10], aB: [74, 114], w: -46, sway: 1 }], [.55, { lean: 6, lF: [54, -30], lB: [6, -54], aF: [10, 40], aB: [40, 90], w: 10, sway: 4 }], [.8, { lean: 2, lF: [40, -20], lB: [-18, -40], aF: [44, 76], aB: [-50, -80], w: 104, sway: 10, head: -6 }], [1, { lean: -2, lF: [34, -6], lB: [-20, -30], aF: [52, 88], aB: [-66, -100], w: 124, sway: 15, head: -10 }]) },
  atk1: swing(14, { lean: -8, aF: [165, 205], w: 235, aB: [30, 60], lF: [20, 6], lB: [-20, -26], sway: -2 }, { lean: 20, aF: [66, 74], w: 72, lF: [42, 2], lB: [-34, -42], hx: 3, aB: [-50, -30], sway: 9 }, { lean: 22, aF: [28, 30], w: 22, lF: [42, 2], lB: [-34, -42], hx: 3, aB: [-50, -30], sway: 7 }),
  atk2: swing(14, { lean: 16, aF: [-20, -30], w: -48, lF: [36, 0], lB: [-30, -36], sway: 3 }, { lean: 4, aF: [96, 100], w: 98, lF: [30, 2], lB: [-28, -34], hx: 3, aB: [-60, -50], sway: 9 }, { lean: -5, aF: [140, 160], w: 172, lF: [30, 2], lB: [-28, -34], hx: 3, aB: [-60, -50], sway: 8 }),
  atk3: { n: 26, f: keys([0, {}], [.3, { lean: -12, aF: [-70, 50], w: 88, aB: [60, 80], lF: [10, -10], lB: [-26, -30], hx: -3, sway: -2 }], [.4, { lean: -12, aF: [-70, 50], w: 88, aB: [60, 80], lF: [10, -10], lB: [-26, -30], hx: -3, sway: -2 }], [.5, { lean: 30, aF: [86, 88], w: 90, aB: [-80, -80], lF: [62, 4], lB: [-52, -58], hx: 8, sway: 13 }], [.74, { lean: 30, aF: [84, 88], w: 90, aB: [-80, -80], lF: [62, 4], lB: [-52, -58], hx: 8, sway: 8 }], [1, {}]) },
  up: { n: 20, f: keys([0, {}], [.25, { aF: [40, 60], w: 60, lean: 10 }], [.5, { lean: -8, aF: [165, 178], w: 180, head: -14, aB: [-40, -20] }], [.7, { lean: -10, aF: [190, 205], w: 225, head: -14, aB: [-40, -20] }], [1, {}]) },
  air: { n: 20, f: keys([0, { lF: [50, -10], lB: [-10, -40] }], [.25, { lean: -6, aF: [170, 200], w: 232, lF: [50, -10], lB: [-10, -40], sway: 6 }], [.48, { lean: 22, aF: [60, 60], w: 60, lF: [30, -40], lB: [-30, -60], sway: 12 }], [.7, { lean: 24, aF: [0, -10], w: -10, lF: [30, -40], lB: [-30, -60], sway: 12 }], [1, { lF: [40, -22], lB: [-22, -34] }]) },
  plunge: { n: 2, f: t => ({ ...BASE, lean: 10, aF: [30, 4], aB: [36, 8], w: 0, lF: [70, -40], lB: [40, -70], sway: 12 + t * 6, lift: 12 }) },
  land: { n: 1, f: () => ({ ...BASE, ...KNEEL, lean: 24, aF: [40, 14], aB: [44, 18], w: 4, sway: 5, hx: -4, lift: 0 }) },
  parry: { n: 8, f: keys([0, {}], [.35, { lean: -4, aF: [70, 130], w: 186, aB: [60, 130], lF: [24, 6], lB: [-24, -30] }], [1, { lean: -6, aF: [70, 128], w: 184, aB: [60, 130], lF: [26, 6], lB: [-26, -32] }]) },
  dodge: { n: 14, f: keys([0, { lean: 30, lF: [40, 0], lB: [-30, -60] }], [.25, { lean: -38, lF: [84, 88], lB: [62, -20], aF: [-60, -80], w: -88, aB: [40, 90], sway: 12, low: 3 }], [.75, { lean: -38, lF: [84, 86], lB: [62, -20], aF: [-60, -80], w: -88, aB: [40, 90], sway: 14, low: 3 }], [1, KNEEL]) },
  hurt: { n: 8, f: keys([0, { lean: -8, head: 10, aF: [30, 70], w: 90 }], [.3, { lean: -26, head: -18, aF: [60, 100], aB: [80, 110], w: 136, lF: [34, 18], lB: [-4, -34], sway: -7 }], [1, { lean: 10, head: 8, aF: [30, 50], aB: [20, 60], w: 60, lF: [26, 0], lB: [-18, -30], sway: 3 }]) },
  llanto: { n: 26, f: keys([0, {}], [.2, { bl: 1, head: 12, aB: [40, 140], lean: 6 }], [.45, { bl: 1, head: 18, aB: [58, 158], lean: 8 }], [.6, { bl: 1, head: 14, aB: [66, 150], lean: 7 }], [.8, { head: 4, aB: [30, 80], lean: 4 }], [1, {}]) },
  turn: { n: 7, f: keys([0, { lean: -12, head: 12, lF: [-20, -34], lB: [26, 4], aF: [-30, -10], w: -40, sway: -9 }], [.5, { lean: 2, head: 0, lF: [6, -10], lB: [4, -14], aF: [10, 40], w: 20, sway: -4 }], [1, { lean: 10, lF: [28, 4], lB: [-24, -34], aF: [-10, 10], w: -30, sway: 5 }]) },
  brake: { n: 8, f: keys([0, { lean: -10, lF: [46, 26], lB: [6, -36], aF: [40, 70], aB: [40, 80], w: 20, sway: -6 }], [.4, { lean: -14, lF: [50, 30], lB: [10, -40], aF: [50, 80], aB: [50, 90], w: 40, sway: -10 }], [1, { sway: -2 }]) },
  start: { n: 6, f: keys([0, { lean: 6, lF: [20, 0], lB: [-16, -26] }], [1, { lean: 22, lF: [44, 4], lB: [-36, -56], aF: [-30, -10], aB: [30, 80], w: -60, sway: 8 }]) },
  soft: { n: 8, f: keys([0, { lean: 20, head: 6, lF: [52, -24], lB: [18, -58], aF: [36, 30], aB: [-40, -20], w: 40, sway: -6 }], [.4, { lean: 24, head: 10, lF: [58, -28], lB: [22, -64], aF: [30, 24], aB: [-46, -20], w: 34, sway: -3 }], [1, {}]) },
  rise: { n: 12, f: keys([0, { ...KNEEL, lean: 14, head: 14, aF: [30, 78], aB: [34, 80], w: 180, hx: -2 }], [.5, { lF: [50, -10], lB: [-6, -60], lean: 18, aF: [30, 60], w: 110 }], [1, {}]) },
  carga: { n: 14, f: keys([0, {}], [.35, { lean: 16, head: -6, aF: [-50, -70], w: -84, aB: [50, 90], lF: [46, -6], lB: [-26, -52], sway: -3 }], [1, { lean: 20, head: -8, aF: [-58, -84], w: -100, aB: [56, 94], lF: [52, -10], lB: [-28, -58], sway: 3 }]) },
  tajo: { n: 28, f: keys([0, { lean: 20, aF: [-58, -84], w: -100, aB: [56, 94], lF: [52, -10], lB: [-28, -58] }], [.16, { lean: 26, aF: [20, 10], w: 6, aB: [-20, 0], lF: [58, 4], lB: [-48, -56], hx: 5, sway: 14 }], [.28, { lean: 10, aF: [104, 112], w: 116, aB: [-70, -60], lF: [54, 4], lB: [-44, -52], hx: 7, sway: 15 }], [.42, { lean: -10, head: -8, aF: [165, 192], w: 214, aB: [-70, -60], lF: [46, 4], lB: [-38, -46], hx: 6, sway: 10 }], [.7, { lean: -8, aF: [160, 190], w: 208, aB: [-50, -40], lF: [40, 4], lB: [-34, -42], hx: 4, sway: 4 }], [1, {}]) },
  vuelo: { n: 8, f: keys([0, { lean: 30, lF: [10, -20], lB: [-20, -50], aF: [-40, -30], w: -70, aB: [40, 90], sway: 4 }], [.3, { lean: 74, head: -40, lF: [-56, -74], lB: [-72, -88], aF: [-70, -80], aB: [100, 96], w: -92, sway: 6, lift: 8 }], [.8, { lean: 70, head: -36, lF: [-50, -70], lB: [-68, -84], aF: [-66, -78], aB: [96, 94], w: -90, sway: 9, lift: 8 }], [1, { lean: 14, lF: [40, -20], lB: [-20, -40], aF: [20, 60], w: 60 }]) },
  ex1: { n: 34, f: keys([0, { aF: [30, 60], w: 60 }], [.16, { lean: -16, aF: [-66, 40], w: 84, aB: [60, 80], lF: [10, -10], lB: [-28, -34], hx: -4 }], [.3, { lean: -18, aF: [-70, 44], w: 86, aB: [60, 80], lF: [10, -10], lB: [-28, -34], hx: -5 }], [.42, { lean: 32, aF: [86, 88], aB: [80, 88], w: 90, lF: [62, 4], lB: [-54, -60], hx: 8, sway: 14 }], [.62, { lean: 26, aF: [80, 92], aB: [74, 92], w: 98, lF: [58, 2], lB: [-50, -56], hx: 6, sway: 5 }], [.76, { lean: -20, aF: [-50, 20], w: 60, aB: [40, 60], lF: [24, 6], lB: [-26, -30], hx: -3, sway: -8 }], [1, {}]) },
  ex2: { n: 34, f: keys([0, {}], [.2, { lean: 8, head: 10, aF: [-60, -90], w: -100, aB: [70, 90], lF: [30, 0], lB: [-24, -34] }], [.34, { lean: 4, head: 12, aF: [-70, -100], w: -110, aB: [76, 92], lF: [30, 0], lB: [-24, -34] }], [.44, { lean: 18, aF: [90, 94], w: 96, aB: [-60, -50], lF: [48, 2], lB: [-40, -48], hx: 5, sway: 15 }], [.56, { lean: 10, aF: [140, 160], w: 176, aB: [-60, -50], lF: [44, 2], lB: [-38, -46], hx: 5, sway: 10 }], [.78, { lean: -2, head: 14, aF: [10, 20], w: 12, aB: [-10, 0], sway: 2 }], [1, {}]) },
  ex3: { n: 34, f: keys([0, {}], [.18, { lean: -14, head: -10, aF: [160, 186], aB: [150, 180], w: 196, lF: [22, 4], lB: [-22, -30], lift: 0 }], [.32, { lean: -18, head: -14, aF: [168, 196], aB: [158, 190], w: 214, lF: [22, 4], lB: [-22, -30] }], [.44, { ...KNEEL, lean: 34, aF: [52, 40], aB: [56, 44], w: 40, hx: 4, sway: 14 }], [.7, { ...KNEEL, lean: 30, head: 16, aF: [50, 40], aB: [54, 44], w: 38, hx: 4, sway: 3 }], [1, {}]) },
  dead: { n: 26, f: keys([0, { lean: -18, w: 100 }], [.3, { ...KNEEL, lean: 6, aF: [20, 20], w: 40 }], [.55, { ...KNEEL, lean: 26, head: 24, aF: [30, 20], w: 80 }], [.85, { lean: 88, lF: [-84, -88], lB: [-80, -92], aF: [84, 90], aB: [70, 88], w: 92, sway: -4, hx: -6, low: 1 }], [1, { lean: 88, lF: [-84, -88], lB: [-80, -92], aF: [84, 90], aB: [70, 88], w: 92, sway: -4, hx: -6, low: 1 }]) },
  kneel: { n: 12, f: t => ({ ...BASE, ...KNEEL, bl: 1, lean: 12 + sn(t), head: 14, aF: [30, 78], aB: [34, 80], w: 180, sway: 1 + sn(t), hx: -2 }) },
  heal: { n: 16, f: keys([0, {}], [.3, { ...KNEEL, lean: 6, aF: [60, 150], aB: [60, 150], w: null }], [.8, { ...KNEEL, lean: -4, head: -16, aF: [70, 160], aB: [70, 160], w: null }], [1, {}]) },
  cast: { n: 18, f: keys([0, {}], [.35, { lean: -12, head: -18, aF: [120, 170], w: 200, aB: [-80, -120], sway: 6 }], [.55, { lean: 14, aF: [84, 90], w: 95, aB: [-70, -60], lF: [36, 4], lB: [-30, -36], sway: 11 }], [1, {}]) },
  climb: { n: 12, f: t => ({ ...BASE, lean: 6, aF: [150 + sn(t) * 22, 176], aB: [150 - sn(t) * 22, 176], w: null, lF: [40 + sn(t) * 24, -10], lB: [40 - sn(t) * 24, -10], sway: 1 }) }
};
const foe = (o) => ({
  idle: { n: 10, f: t => ({ ...BASE, lean: 6 + sn(t) * 1.4, head: sn(t, .2) * 3, sway: sn(t), ...o.idle, ...(o.idle && o.idle.aF ? { aF: o.idle.aF.map(v => v + sn(t, .15) * 3) } : {}) }) },
  walk: { n: 14, f: t => runPose(t, o.amp || 24, o.lean || 8, { sway: 3, ...o.walk }) },
  wind: { n: 12, f: keys([0, o.idle || {}], [.75, o.wind], [1, { ...o.wind, lean: (o.wind.lean || 0) - 5 }]) },
  atk: { n: 18, f: keys([0, o.wind], [.3, o.hit], [.6, o.end || o.hit], [1, o.idle || {}]) },
  hurt: { n: 7, f: keys([0, { lean: 8, head: 16 }], [.3, { lean: -26, head: -20, aF: [66, 110], aB: [50, 90], w: 146, lF: [30, 14], lB: [-6, -34], sway: -6 }], [1, { ...o.idle, lean: 4 }]) },
  alert: { n: 10, f: keys([0, o.idle || {}], [.4, { ...o.idle, lean: -10, head: -16, aB: [60, 110], sway: -4 }], [1, { ...o.idle, lean: 14, head: 8 }]) },
  turn: { n: 6, f: keys([0, { ...o.idle, lean: -6, head: 10, lF: [-10, -20], lB: [16, 0], sway: -5 }], [1, o.idle || {}]) },
  deadB: { n: 16, f: keys([0, { lean: 10, head: 20 }], [.35, { ...KNEEL, lean: 4, head: -24, aF: [-30, -40], aB: [-30, -50], w: null }], [.6, { ...KNEEL, lean: -8, head: -34, aF: [-40, -50], aB: [-40, -60], w: null }], [1, { lean: -86, head: -10, lF: [84, 40], lB: [80, 88], aF: [-80, -100], aB: [-90, -110], w: null, low: 2 }]) },
  stun: { n: 10, f: t => ({ ...BASE, ...KNEEL, lean: 20 + sn(t) * 3, head: 24, aF: [16, 20], aB: [10, 10], w: 78 }) },
  dead: { n: 16, f: keys([0, { lean: -20 }], [.4, { ...KNEEL, lean: 14, head: 20, w: 60 }], [1, { lean: 86, lF: [-84, -88], lB: [-80, -92], aF: [84, 90], aB: [70, 88], w: 92, low: 2 }]) }
});
AN.cirial = foe({ idle: { aF: [40, 80], w: 172, aB: [30, 70] }, walk: { aF: [40, 80], w: 170 }, wind: { lean: -12, aF: [150, 200], w: 220, aB: [120, 170], lB: [-24, -28] }, hit: { lean: 24, aF: [70, 80], w: 82, aB: [60, 80], lF: [44, 4], lB: [-34, -40], hx: 4 }, end: { lean: 28, aF: [44, 54], w: 58, aB: [40, 60], lF: [44, 4], lB: [-34, -40], hx: 4 } });
AN.flag = foe({ amp: 42, lean: 20, idle: { lean: 14, aF: [30, 60], w: 10 }, walk: { aF: [20, 70], w: 20, sway: 5 }, wind: { lean: -14, aF: [170, 215], w: 235, curl: 60, lB: [-30, -40] }, hit: { lean: 34, aF: [80, 86], w: 88, whip: 27, curl: 0, lF: [56, 6], lB: [-48, -56], hx: 6 }, end: { lean: 34, aF: [60, 66], w: 74, whip: 26, curl: -20, lF: [56, 6], lB: [-48, -56], hx: 6 } });
AN.exhu = foe({ amp: 26, idle: { aF: [20, 60], w: 40, lean: 10 }, walk: { aF: [30, 70], w: 60 }, wind: { lean: -8, aF: [160, 195], w: 220 }, hit: { lean: 20, aF: [74, 78], w: 80, lF: [38, 4], lB: [-28, -36], hx: 3 }, end: { lean: 24, aF: [30, 30], w: 30, lF: [38, 4], lB: [-28, -36], hx: 3 } });
AN.costal = foe({ amp: 20, idle: { aF: [60, 150], aB: [50, 150], w: 196, lean: 10 }, walk: { aF: [60, 150], aB: [50, 150], w: 200, lean: 12 }, wind: { lean: -18, aF: [165, 195], aB: [160, 190], w: 218, lF: [26, 8], lB: [-22, -30] }, hit: { lean: 34, aF: [60, 58], aB: [54, 60], w: 62, lF: [46, 4], lB: [-36, -44], hx: 4 }, end: { lean: 36, aF: [52, 52], aB: [50, 56], w: 58, lF: [46, 4], lB: [-36, -44], hx: 4 } });
AN.beata = foe({ amp: 5, lean: 14, idle: { lean: 14, aF: [46, 100], w: 180, aB: [50, 100], lift: 8 }, walk: { aF: [46, 100], w: 180, lift: 8 }, wind: { lean: -6, head: -16, aF: [130, 170], aB: [120, 170], w: 180, lift: 12, sway: 3 }, hit: { lean: 20, aF: [84, 100], aB: [84, 90], w: 180, lift: 10, sway: 4 } });
AN.camp = {
  rugir: { n: 20, f: keys([0, { lean: 20, head: 20, aF: [20, 10], w: 20 }], [.35, { lean: 26, head: 26, aF: [10, 30], aB: [10, 40], w: 14 }], [.55, { lean: -18, head: -26, aF: [100, 150], aB: [-90, -140], w: 170, lF: [26, 6], lB: [-26, -32], sway: 6 }], [.85, { lean: -20, head: -28, aF: [104, 154], aB: [-94, -144], w: 174, lF: [26, 6], lB: [-26, -32], sway: 3 }], [1, { aF: [24, 60], aB: [10, 50], w: 34, lean: 10 }]) },
  ...foe({ amp: 26, lean: 12, idle: { aF: [24, 60], aB: [10, 50], w: 34, lean: 10 }, walk: { aF: [10, 40], w: -30, lean: 14 }, wind: { lean: -16, aF: [165, 195], aB: [150, 180], w: 214, lF: [28, 8], lB: [-24, -32] }, hit: { lean: 34, aF: [62, 62], aB: [50, 60], w: 74, lF: [50, 4], lB: [-38, -46], hx: 4 }, end: { lean: 38, aF: [54, 54], aB: [46, 54], w: 70, lF: [50, 4], lB: [-38, -46], hx: 4 } }),
  wind2: { n: 12, f: keys([0, { aF: [24, 60], w: 34 }], [1, { lean: -8, aF: [-80, -60], w: -84, aB: [40, 80], lF: [24, 6], lB: [-30, -36] }]) },
  atk2: { n: 20, f: keys([0, { lean: -8, aF: [-80, -60], w: -84, lF: [24, 6], lB: [-30, -36] }], [.35, { lean: 20, aF: [60, 76], w: 84, lF: [48, 4], lB: [-36, -44], hx: 5 }], [.65, { lean: 22, aF: [110, 130], w: 140, lF: [48, 4], lB: [-36, -44], hx: 5 }], [1, {}]) },
  leap: { n: 2, f: () => ({ ...BASE, lean: 6, aF: [165, 190], aB: [160, 185], w: 205, lF: [60, -20], lB: [20, -60], sway: 6 }) },
  toll: { n: 14, f: t => ({ ...BASE, lean: -6 + sn(t) * 12, head: sn(t) * 22, aF: [140, 190], aB: [140, 190], w: 200, lF: [24, 4], lB: [-24, -28] }) }
};
// ───── Angelote y Madre de los Siete Puñales: dibujo propio
SK.quer = {
  w: 80, h: 60, ox: 40, oy: 44, draw(P, p, t) {
    const x = 40, y = 30, f = p.fl;
    for (const s of [1, -1]) { const q = s < 0 ? C.porc : C.porc.slice(0, 3); for (let i = 0; i < 4; i++) P.poly([[x - 2, y - 2 + i], ...quad([x - 6, y - 4 + i], [x - 14 + i, y - 8 - f * 9 + i * 3], [x - 22 + i * 3 + (s > 0 ? 5 : 0), y - f * 13 + i * 4]), [x - 6, y + 4 + i]], q, u => .3 + u * .6); }
    for (let i = 0; i < 7; i++) P.ink([[x - 6 - i * 1.4, y - 2 - f * 2], [x - 8 - i * 2.1, y - 1 - f * (4 + i) + i * .6]], C.porc[1]); P.ell(x + 1, y, 7, 7.5, C.porc); P.ell(x + 5, y + 2.6, 2, 1.7, C.red.slice(3), (u, v) => .6 - v * .4); for (let i = 0; i < 7; i++) P.ell(x - 5 + i * 1.7, y - 5.4 - Math.sin(i / 6 * 3) * 2.4, 1.9, 1.8, C.gold); P.ell(x - 4.6, y - 2, 2.4, 3, C.gold); { const f = (a, b) => [a, b]; ojo(P, f, x + 2.6, y + .6, 3.4, 2.8, { iris: ramp('#143a6e #2d78b4 #8ed8e8'), mira: .14 }); ojo(P, f, x + 6.6, y + .6, 2, 2.6, { iris: ramp('#143a6e #2d78b4 #8ed8e8'), mira: .05 }); } P.line(x + 2, y + 2, x + 2, y + 5, C.blood); P.line(x + 6, y + 2, x + 6, y + 6, C.blood);
    if (p.bite) { P.ell(x + 5, y + 5, 2.6, 2.6, C.ink); P.set(x + 4, y + 3, C.white); P.set(x + 6, y + 3, C.white); } else P.line(x + 3, y + 5, x + 5, y + 5, C.red[1]); P.ink([[x - 3, y - 3], [x - .6, y], [x - 2, y + 3], [x + .6, y + 7]], C.porc[0]); P.ink([[x - .6, y], [x + 1.4, y + 1]], C.porc[0]);
  }
};
const qf = (n, o) => ({ n, f: t => ({ fl: sn(t) * .5 + .5, ...o }) });
AN.quer = { idle: qf(12), walk: qf(12), wind: qf(3, { bite: 1 }), atk: { n: 1, f: () => ({ fl: 1.1, bite: 1 }) }, hurt: qf(2), alert: qf(12), turn: qf(12), deadB: qf(4, { bite: 1 }), stun: qf(4), dead: qf(4, { bite: 1 }) };
SK.madre = {
  w: 200, h: 190, ox: 96, oy: 172, draw(P, p) {
    const x = 96, y = 172 - 14, s = p.s || 0, hy = y - 104 + (p.b || 0), sy = hy + 22, r = p.r || 0;
    for (let i = 0; i < 24; i++) { const a = i * 15 + 7.5, L = i & 1 ? 27 : 36; const q = dirA(x + 2, hy, a, L), n = dirA(x + 2, hy, a + 7, 19), m = dirA(x + 2, hy, a - 7, 19); P.poly([n, q, m], C.gold, (u, v) => .45 + u * .5); }
    P.ell(x + 2, hy, 21, 21, C.gold, (u, v) => { const d = Math.hypot(u, v); return d > .88 ? .95 : d > .78 ? .15 : .45 - v * .3; });
    // manto
    P.poly([[x - 13, sy - 4], ...quad([x - 22, sy + 6], [x - 30, sy + 40], [x - 44 - s * 5, y - 2]), [x - 30 - s * 4, y - 9], [x - 22 - s * 3, y + 7], [x - 9 - s * 2, y - 5], [x + 3 - s, y + 10], [x + 13, y - 5], [x + 27, y + 5], ...quad([x + 36, y - 6], [x + 28, sy + 36], [x + 17, sy])], C.viol, (u, v) => .72 - u * .45 + Math.sin(u * 22 + v * 4) * .15);
    P.atop = true; for (let i = 0; i < 70; i++) { const a = x - 46 + i * 1.35, b = y - 14 + Math.sin(i * .8) * 2.4; P.set(a, b, C.gold[2]); P.set(a, b - 5, C.gold[1]); if (i % 7 === 3) P.ell(a, b - 13, 2.4, 3.4, C.gold); } P.atop = false;
    P.poly([[x - 8, sy], [x + 12, sy], [x + 16, y - 24], [x + 1, y - 20], [x - 9, y - 24]], C.black, (u, v) => .7 - u * .4 + Math.sin(u * 15) * .15);
    // toca y rostro
    P.ell(x, hy + 2, 13, 16, C.viol, (u, v) => .75 - u * .5 - v * .2); P.poly([[x - 8, hy + 7], [x + 12, hy + 7], [x + 14, sy - 3], [x + 2, sy + 1], [x - 9, sy - 3]], C.viol, fold); P.ell(x + 3, hy + 1, 9.5, 12, C.porc, (u, v) => .5 - u * .2 - v * .2); P.ell(x + 4.5, hy + 2.5, 7, 9, C.skin, (u, v) => .72 - u * .1 - v * .3);
    { const f = (a, b) => [a, b], q = { iris: ramp('#33060f #8e1626 #e34a3a'), triste: 1, abre: p.bl ? 0 : 1, lloro: 1 }; P.ell(x + 1.8, hy, 3.4, 2.8, C.skin.slice(0, 3)); P.ell(x + 9, hy, 2.6, 2.6, C.skin.slice(0, 3)); ojo(P, f, x + 1.8, hy + .3, 5.6, 3.8, q); ojo(P, f, x + 9, hy + .3, 3.6, 3.6, q); } for (const [a, l] of [[1, 9], [3, 5], [9, 10]]) P.line(x + a, hy + 2, x + a, hy + 2 + l, C.red[2]); p.o ? P.ell(x + 5.5, hy + 8, 2.6, 3.6, C.ink) : P.line(x + 4, hy + 8, x + 7, hy + 8, C.red[0]);
    for (let i = 0; i < 9; i++) P.ink(quad([x - 14 + i * 3.4, sy + 8 + hash(i) * 8], [x - 20 + i * 4.6 - s, sy + 40], [x - 38 + i * 8.4 - s * 4, y - 20]), C.viol[i & 1 ? 1 : 4]);
    for (let i = 0; i < 5; i++) P.ink(quad([x - 5 + i * 3, sy + 24], [x - 5 + i * 3.4, sy + 44], [x - 6 + i * 4.4, y - 26]), C.black[i & 1 ? 1 : 4]); P.ink([[x - 9, sy + 1], [x - 9.6, y - 26]], C.gold[4]); P.ink([[x + 13, sy + 1], [x + 16.6, y - 26]], C.gold[4]);
    P.ink([[x + 4.6, hy + 1], [x + 7, hy + 5], [x + 5, hy + 5.6]], C.skin[2]); P.ink([[x - .4, hy - 2.4], [x + 3, hy - 1.6]], C.skin[1]); P.ink([[x + 7.4, hy - 1.6], [x + 10.4, hy - 2.4]], C.skin[1]); for (let i = 0; i < 12; i++) { const a = 100 + i * 14.5, q = dirA(x + 2, hy, a, 18); P.ell(...q, 1.3, 1.3, C.red); }
    // corazón y puñales
    const cx = x + 3, cy = sy + 15; P.ell(cx - 3, cy, 4.5, 4.5, C.red); P.ell(cx + 3, cy, 4.5, 4.5, C.red); P.poly([[cx - 7, cy + 1], [cx + 7, cy + 1], [cx, cy + 10]], C.red);
    for (let i = 0; i < (p.d ?? 7); i++) { const a = 100 + i * 27, q = dirA(cx, cy + 2, a, 6), e = dirA(cx, cy + 2, a, 19); P.line(...q, ...e, C.steel[2], 2); const n = dirA(...e, a + 90, 3), m = dirA(...e, a - 90, 3); P.line(...n, ...m, C.gold[2], 2); P.line(...e, ...dirA(...e, a, 5), C.gold[1], 2); }
    // brazos
    for (const [o, a, b] of [[-11, -p.a * .9, -p.c], [15, p.a, p.c]]) { const q = [x + o, sy + 6], e = dirA(...q, a, 17), h = dirA(...e, b, 15); P.cap(...q, 6, ...e, 6.5, C.viol); P.cap(...e, 5, ...h, 7, C.viol); P.cap(...h, 3, ...dirA(...h, b, 6), 1.6, C.skin); for (let i = -1; i < 2; i++) P.line(...dirA(...h, b, 5), ...dirA(...h, b + i * 22, 11), C.skin[1]); }
  }
};
AN.madre = {
  rugir: { n: 18, f: t => ({ a: 28 + Math.sin(t * Math.PI) * 90, c: 60 + Math.sin(t * Math.PI) * 100, b: -Math.sin(t * Math.PI) * 5, s: sn(t * 3) * 2, o: t > .2 ? 1 : 0 }) },
  idle: { n: 14, f: t => ({ bl: t > .6 && t < .66 ? 1 : 0, a: 28, c: 60 + sn(t) * 5, b: sn(t) * 1.5, s: sn(t, .2) }) },
  rezo: { n: 10, f: t => ({ a: 50, c: 150 + sn(t) * 8, b: -2, s: sn(t), o: 1, d: 2 }) },
  wind: { n: 12, f: t => ({ a: lerp(28, 100, t), c: lerp(60, 150, t), b: -t * 3, s: t * 2 }) },
  atk: { n: 6, f: t => ({ a: 84, c: 86 - t * 14, b: 3, s: 5 + t * 2, o: 1 }) },
  stun: { n: 10, f: t => ({ a: 12, c: 8, b: 10 + sn(t) * 2, s: 0, o: 1, d: 0 }) },
  dead: { n: 18, f: t => ({ a: 40 + t * 110, c: 60 + t * 110, b: t * 4, s: sn(t * 2) * 2, o: 1, d: 7 }) }
};

// ───── Fotogramas: caché por pose, y mezcla en vivo al cambiar de animación
const LOOP = ['idle', 'run', 'walk', 'kneel', 'climb', 'toll', 'stun', 'rezo'], cache = new Map();
const poseAt = (sk, an, t) => { const A = AN[sk][an] || AN[sk].idle, i = clamp(Math.floor(t * A.n), 0, A.n - 1); return { i, p: A.f(i / (LOOP.includes(an) ? A.n : Math.max(1, A.n - 1))) }; };
function render(sk, p) {
  const V = SK[sk].pal; if (V) { const g = {}; for (const k in V) { g[k] = C[k]; C[k] = V[k]; } const s = SK[sk].pal; SK[sk].pal = null; try { return render(sk, p); } finally { SK[sk].pal = s; Object.assign(C, g); } }
  const S = SK[sk], P = new Px(S.w * DEN, S.h * DEN); P.S = DEN; P.dth = .32; let j = null; if (S.draw) S.draw(P, p); else j = rig(P, S, p, S.ox, S.oy);
  P.rim(.42); P.outline(C.ink); const { w, h, d } = P; let x0 = w, x1 = 0, y0 = h, y1 = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[y * w + x]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 < x0) x0 = x1 = y0 = y1 = 0; const c = mkCanvas(x1 - x0 + 1, y1 - y0 + 1); c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(d.buffer), w, h), -x0, -y0);
  return { c, ox: S.ox - x0 / DEN, oy: S.oy - y0 / DEN, w: c.width / DEN, h: c.height / DEN, wa: j && j.T(-3.6, -1.5).map((v, i) => v - [S.ox, S.oy][i]) };
}
function frame(sk, an, t, extra) {
  const { i, p } = poseAt(sk, an, t); if (SK[sk].hoja) return pieza((AN[sk][an] || AN[sk].idle).H, i); const key = sk + an + i + (extra ? JSON.stringify(extra) : ''); let e = cache.get(key); if (!e) cache.set(key, e = render(sk, { ...p, ...extra })); return e;
}
// Recuerda la pose anterior de cada figura y la funde con la nueva durante unos pasos
function blended(o, sk, an, t, n = 5) {
  const { p } = poseAt(sk, an, t); if (o.ban !== an) { o.bfrom = o.bpose; o.bt = o.ban ? 0 : n; o.ban = an; } o.bpose = p;
  if (SK[sk].hoja) return null; if (o.bt < n && o.bfrom && !SK[sk].draw) { const k = (o.bt + 1) / (n + 1), m = mix(o.bfrom, p, k * (2 - k)); if (o.btk !== G.t) { o.btk = G.t; o.bt++; o.bfr = render(sk, m); } o.bpose = m; return o.bfr; } return null;
}
const tinted = (e, col) => { if (!e['t' + col]) { const c = mkCanvas(e.c.width, e.c.height), g = c.getContext('2d'); g.drawImage(e.c, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, c.width, c.height); e['t' + col] = c; } return e['t' + col]; };
const snap = v => Math.round(v * DEN) / DEN;
function drawFrame(g, e, x, y, face, tint, alpha = 1) { const im = tint ? tinted(e, tint) : e.c; if (alpha < 1) g.globalAlpha = Math.max(0, alpha); if (face < 0) { g.save(); g.translate(snap(x), snap(y)); g.scale(-1, 1); g.drawImage(im, -e.ox, -e.oy, e.w, e.h); g.restore(); } else g.drawImage(im, snap(x) - e.ox, snap(y) - e.oy, e.w, e.h); g.globalAlpha = 1; return e; }
const drawSprite = (g, sk, an, t, x, y, face, tint, extra, alpha) => drawFrame(g, frame(sk, an, t, extra), x, y, face, tint, alpha);

// Fajín con física: cinta de Verlet que reacciona a carrera, saltos y giros
class Cinta {
  constructor(n = 11, l = 3, w = 3.4) { this.n = n; this.l = l; this.w = w; this.p = null; }
  update(x, y, face, wind, suelo = 1e9) { if (!this.p || Math.hypot(this.p[0].x - x, this.p[0].y - y) > 70) this.p = Array.from({ length: this.n }, (_, i) => ({ x: x - face * i, y: y + i * 2, a: x - face * i, b: y + i * 2 })); const p = this.p; p[0].x = x; p[0].y = y; for (let i = 1; i < this.n; i++) { const q = p[i], vx = (q.x - q.a) * .9, vy = (q.y - q.b) * .9; q.a = q.x; q.b = q.y; q.x += vx - face * .05 + wind * Math.sin(G.t * .05 + i * .5) * .07; q.y += vy + .19; } for (let k = 0; k < 4; k++) for (let i = 1; i < this.n; i++) { const a = p[i - 1], b = p[i], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, e = (d - this.l) / d; if (i === 1) { b.x -= dx * e; b.y -= dy * e; } else { a.x += dx * e * .5; a.y += dy * e * .5; b.x -= dx * e * .5; b.y -= dy * e * .5; } if (b.y > suelo) { b.y = suelo; b.a = lerp(b.a, b.x, .5); } } }
  draw(g, cols) { const p = this.p; if (!p) return; for (const pass of [0, 1]) for (let i = 0; i < this.n - 1; i++) { const a = p[i], b = p[i + 1], N = 6; for (let k = 0; k < N; k++) { const t = (i + k / N) / (this.n - 1), x = lerp(a.x, b.x, k / N), y = lerp(a.y, b.y, k / N), w = this.w * (.55 + t * .6), sl = (b.x - a.x) / this.l; if (!pass) { g.fillStyle = cols[0]; g.fillRect(snap(x - w / 2) - .5, snap(y - w / 2) - .5, w + 1, w + 1); } else { g.fillStyle = cols[1 + clamp(Math.floor(1.5 + sl * 1.2 + Math.sin(t * 14 + G.t * .06) * .9), 0, 3)]; g.fillRect(snap(x - w / 2), snap(y - w / 2), snap(w), snap(w)); } } } }
}
// Estelas de los tajos
const arcs = new Map();
function slashSprite(kind, i, col = '#fff2dc', col2 = '#e2473f') {
  const key = kind + i + col; if (arcs.has(key)) return arcs.get(key);
  const R = { a: [38, -150, 40], b: [38, 60, -150], up: [38, -200, 0], air: [40, -150, 90], thrust: 0, tajo: [66, 130, -150], big: [96, -140, 50] }[kind], P = new Px(R && R[0] > 50 ? 220 : 110, R && R[0] > 50 ? 220 : 110), c = P.w / 2, A = hex(col), B = hex(col2), n = 5, t = i / (n - 1);
  if (!R) { for (let x = 0; x < 52; x++) { const w = Math.sin(x / 52 * Math.PI) * 4 * (1 - t); for (let y = -w; y <= w; y++) if (x > t * 40) P.set(c - 4 + x, c + y, Math.abs(y) > w * .5 ? B : A); } }
  else { const [r, a0, a1] = R, h1 = lerp(a0, a1, Math.min(1, .55 + t * .6)), h0 = lerp(a0, a1, t * .85), lo = Math.min(h0, h1), hi = Math.max(h0, h1);
    for (let y = 0; y < P.h; y++) for (let x = 0; x < P.w; x++) { const dx = x - c, dy = (y - c) * (kind === 'up' ? 1 : 1.25), d = Math.hypot(dx, dy), a = Math.atan2(dy, dx) / RAD; for (const b of [a, a - 360]) if (b > lo && b < hi) { const u = (b - h0) / (h1 - h0), th = Math.sin(u * Math.PI * .9 + .1) * r * .3 * (1 - t * .75); if (d < r && d > r - th) P.set(x, y, d > r - 2 - th * .35 ? A : hash(x, y) > t * .9 ? B : 0); } } }
  const cv = P.canvas(); arcs.set(key, cv); return cv;
}

// Votos: la misma mujer con otra arma, otros colores y otras animaciones de peso
const conArma = (pal, weapon) => ({ ...SK.hero, pal, weapon });
SK.hero_penitente = conArma({ cloth: ramp('#1c1418 #38262a #5a3c3a #82584a #a87c60 #d0a888'), red: ramp('#2c1408 #5c2c10 #94501c #c47c30 #e8ac54 #ffdc94'), veil: ramp('#140c0c #2c1a1a #48302c #6c4a40 #94705c #c09c80') }, (P, h, a) => { const f = local(h, 180 - a); P.poly([f(-2.7, -4), f(-3, -33), f(-1.2, -40), f(1.6, -37), f(3, -32), f(2.7, -4)], C.steel, (u, v, x, y) => (u < .36 ? .95 : u < .6 ? .3 : .66) - (hash(x >> 2, y >> 2) > .9 ? .25 : 0)); for (let i = 0; i < 5; i++) P.ink([f(-1.6, -9 - i * 5), f(1.6, -8 - i * 5)], C.steel[1]); P.lim(f(0, -2), f(0, 10), [[0, 1.1, 1.1], [1, .9, .9]], C.boot, t => Math.sin(t * 26) * .15); P.lim(f(-6, -3.4), f(6, -3.4), [[0, 1.3, 1.3], [1, 1.3, 1.3]], C.rust); P.ell(...f(0, 10.6), 1.8, 1.8, C.rust); });
SK.hero_saetera = conArma({ cloth: ramp('#101a30 #1c2e50 #2c4a78 #4470a0 #6c9cc4 #a8d0e8'), red: ramp('#14283c #24507c #3c80b4 #64b0d8 #9cd8f0 #e0f8ff'), veil: ramp('#d8d4e4 #e4e0ec #ece8f2 #f4f0f8 #fcf8ff #ffffff').map((v, i) => ramp('#4c5470 #707c98 #98a4bc #bcc8d8 #dce4ee #f8fcff')[i]) }, (P, h, a) => { const f = local(h, 180 - a); P.lim(f(0, 14), f(0, -26), [[0, .9, .9], [1, .9, .9]], C.gold, t => Math.sin(t * 30) * .12); P.poly([f(-2.4, -25), f(0, -36), f(2.4, -25), f(0, -22)], C.steel, u => .95 - u * .6); for (let i = 0; i < 12; i++) P.ell(...f(...dirA(0, -25, i * 30, 4.6)), .7, .7, C.gold); P.ell(...f(0, -25), 1.6, 1.6, C.red); });
SK.hero_tornera = conArma({ cloth: ramp('#0c1814 #16302a #245048 #387468 #5c9c8c #98ccb8'), red: ramp('#2c0c30 #581c5c #8c3490 #bc5cbc #e08ce0 #ffc8f8'), veil: ramp('#0a1210 #14221e #22382f #365446 #547868 #80a490') }, (P, h, a) => { const f = local(h, 180 - a); P.poly(smooth([f(-1.2, -2), f(-2.4, -9), f(-1, -16), f(3.4, -21.5), f(2, -14), f(1.4, -8), f(1.3, -2)]), C.steel, u => u < .5 ? .95 : .5); P.lim(f(0, -1), f(0, 4), [[0, .8, .8], [1, .7, .7]], C.boot); P.lim(f(-2.4, -2.4), f(2.4, -2.4), [[0, .8, .8], [1, .8, .8]], C.gold); P.ell(...f(0, 4.6), 1, 1, C.red); });
for (const k of ['penitente', 'saetera', 'tornera']) AN['hero_' + k] = AN.hero;
