// Cinemáticas: planos sobre cuadros, con cámara que se mueve, figuras animadas, efectos, música y texto que se escribe solo.
// Un plano: { q: cuadro, de: [x, y, zoom], a: [x, y, zoom], s: segundos, act: [figuras], fx: 'ceniza lluvia sal humo rayo tiembla rojo', son: sonido, cara: retrato, t: texto }
const Cine = {
  on: null,
  pinta(g) {
    const C = this.on, p = C.p[C.i], s = (performance.now() - C.t0) / 1000, k = Math.min(1, s / (p.s || 9)), e = k * (2 - k), de = p.de || [.5, .5, 1.15], a = p.a || [.5, .45, 1.3], m = i => lerp(de[i], a[i], e), fx = p.fx || '';
    g.setTransform(DN, 0, 0, DN, 0, 0); g.imageSmoothingEnabled = true; g.fillStyle = '#080705'; g.fillRect(0, 0, VW, VH); const tb = fx.includes('tiembla') ? 2.2 : 0, tx = (Math.random() - .5) * tb, ty = (Math.random() - .5) * tb;
    if (p.cara) { const c = retrato(p.cara), z = m(2) * VH / c.height * .94, w = c.width * z, h = c.height * z; g.drawImage(c, VW * (p.der ? .64 : .36) - w / 2 + (m(0) - .5) * 60 + tx, VH * .43 - h * (p.cara === 'nina' ? .36 : .5) + ty, w, h); const r = this.som ||= (() => { const v = mkCanvas(VW, VH), q = v.getContext('2d'), x = q.createRadialGradient(173, 112, 60, 173, 116, 128); x.addColorStop(0, 'rgba(8,7,5,0)'); x.addColorStop(1, '#080705'); q.fillStyle = x; q.fillRect(0, 0, VW, VH); return v; })(); g.save(); if (p.der) { g.translate(VW, 0); g.scale(-1, 1); } g.drawImage(r, 0, 0); g.restore(); }
    else { const i = IMG[p.q]; if (i && i.naturalWidth) { const z = Math.max(VW / i.naturalWidth, VH / i.naturalHeight) * m(2), w = i.naturalWidth * z, h = i.naturalHeight * z; g.drawImage(i, clamp(VW / 2 - w * m(0), VW - w, 0) + tx, clamp(VH * .42 - h * m(1), VH - h, 0) + ty, w, h); } }
    if (p.osc) { g.fillStyle = `rgba(8,7,5,${p.osc})`; g.fillRect(0, 0, VW, VH); }
    for (const o of p.act || []) { if (!SK[o.sk]) continue; const an = AN[o.sk][o.an || 'idle'] ? o.an || 'idle' : 'idle', f = frame(o.sk, an, o.una ? Math.min(.99, s / (o.v || 2)) : (s / (o.v || 1.1) + (o.d || 0)) % 1), z = (o.z || 2) * (1 + (o.zv || 0) * e), x = o.x * VW + (o.vx || 0) * s + tx, y = (o.y || .86) * VH + ty, im = o.t ? tinted(f, o.t) : f.c; if (o.t && o.luz !== 0) { const r = f.h * z * .62; g.globalAlpha = .5; g.drawImage(G.glow(o.luz || '#c9b98a'), x - r, y - f.oy * z * .55 - r, r * 2, r * 2); } g.save(); g.translate(x, y); g.scale((o.f || 1) * z, z); g.globalAlpha = clamp(o.al == null ? 1 : o.al, 0, 1); g.drawImage(im, -f.ox, -f.oy, f.w, f.h); g.restore(); }
    if (p.suelo) { g.fillStyle = '#080705'; g.fillRect(0, VH * p.suelo, VW, VH); }
    const par = (n, fn) => { for (let i = 0; i < n; i++) fn(i, hash(i, 1), hash(i, 2), hash(i, 3)); };
    if (fx.includes('ceniza')) par(70, (i, a, b, c) => { g.globalAlpha = .25 + c * .5; g.fillStyle = c > .8 ? '#e8963a' : '#cfc6ae'; const x = (a * VW + Math.sin(s * .7 + i) * 20 - s * (6 + c * 14) + 9999 * VW) % VW, y = (b * VH - s * (5 + c * 18) + 9999 * VH) % VH; g.fillRect(x, y, 1 + c, 1 + c); });
    if (fx.includes('sal')) par(90, (i, a, b, c) => { g.globalAlpha = .3 + c * .6; g.fillStyle = '#f4efdf'; g.fillRect((a * VW + Math.sin(s + i) * 8) % VW, (b * VH + s * (14 + c * 30)) % VH, 1 + c * .8, 1 + c * .8); });
    if (fx.includes('lluvia')) { g.strokeStyle = '#b9c4b4'; g.lineWidth = .6; par(80, (i, a, b, c) => { g.globalAlpha = .12 + c * .25; const x = (a * VW * 1.2 - s * 60 + 9999 * VW) % (VW * 1.2), y = (b * VH + s * (330 + c * 160)) % (VH + 30) - 20; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 3, y + 14 + c * 8); g.stroke(); }); }
    if (fx.includes('humo')) par(9, (i, a, b, c) => { g.globalAlpha = .1 + c * .1; const r = 70 + c * 90, x = (a * VW * 1.6 + s * (6 + c * 10)) % (VW * 1.6) - VW * .3; g.drawImage(G.glow('#8e9a80'), x - r, VH * (.75 + b * .25) - r * .5, r * 2, r); });
    g.globalAlpha = 1; if (fx.includes('rayo')) { const l = s % 4.1; if (l < .09 || l > .17 && l < .24) { g.fillStyle = 'rgba(232,236,214,.5)'; g.fillRect(0, 0, VW, VH); } if (l < .05 && !C.tr) { C.tr = 1; Snd.fx('trueno'); } if (l > 1) C.tr = 0; }
    if (fx.includes('rojo')) { g.globalCompositeOperation = 'multiply'; g.fillStyle = '#c0432c'; g.fillRect(0, 0, VW, VH); g.globalCompositeOperation = 'source-over'; }
    const v = this.vig ||= (() => { const c = mkCanvas(VW, VH), q = c.getContext('2d'), r = q.createLinearGradient(0, VH * .46, 0, VH); r.addColorStop(0, 'rgba(8,7,5,0)'); r.addColorStop(.42, 'rgba(8,7,5,.72)'); r.addColorStop(.75, 'rgba(8,7,5,.9)'); r.addColorStop(1, '#080705'); q.fillStyle = r; q.fillRect(0, 0, VW, VH); return c; })(); g.drawImage(v, 0, 0);
    const b = 22 * Math.min(1, (performance.now() - C.ini) / 700); g.fillStyle = '#080705'; g.fillRect(0, 0, VW, b); g.fillRect(0, VH - b, VW, b); const fu = Math.max(0, 1 - s / .8); if (fu) { g.globalAlpha = fu; g.fillRect(0, 0, VW, VH); g.globalAlpha = 1; }
  },
  // pasa los planos uno a uno; Seguir completa el texto o avanza, Saltar va al final
  ver(p, fin) {
    const C = this.on = { p, i: -1, ini: performance.now(), t0: 0 }; let n = 0, iv;
    const cierra = () => { clearInterval(iv); this.on = null; UI.close(); fin && fin(); }, pon = () => {
      if (++C.i >= p.length) return cierra(); const q = p[C.i], t = conNombre(q.t || ''); C.t0 = performance.now(); if (q.son) for (const f of q.son.split(' ')) Snd.fx(f); if (q.mus) Snd.play(q.mus);
      UI.open(`<div class="cine"${q.voz ? ' data-voz' : ''}>${q.voz ? `<h3>${esc_(q.voz)}</h3>` : ''}<p aria-live="polite"></p><div><button class="sig">Seguir</button>${p.length > 1 ? '<button class="salta">Saltar escena</button>' : ''}</div></div>`, 'peli'); UI.items = null; UI.back = null; const e = $('.cine p'); n = 0; clearInterval(iv);
      iv = setInterval(() => { if (!e.isConnected) { clearInterval(iv); if (this.on === C && !$('.cine')) this.on = null; return; } n += 1; e.textContent = t.slice(0, n); if (n >= t.length) clearInterval(iv); }, 24);
      UI.adv = () => { if (n < t.length) { clearInterval(iv); n = 1e5; e.textContent = t; return; } Snd.fx('ui'); pon(); }; $('.sig').onclick = UI.adv; const s = $('.salta'); if (s) s.onclick = cierra; UI.saltar = cierra;
    }; pon();
  }
};
{ const d = G.draw; G.draw = function () { if (Cine.on && !$('.cine')) Cine.on = null; Cine.on ? Cine.pinta(this.g) : d.call(this); }; }

// ───── Guiones
const SOM = '#0b0a07', tu = o => ({ sk: voto().sk, t: SOM, luz: '#c0432c', ...o }), P_L = (q, o = {}) => ({ q: 'c_' + q, ...o });
const GUION = {
  prologo: () => [
    P_L('toledo', { de: [.62, .4, 1.9], a: [.5, .3, 1.1], s: 12, fx: 'humo rayo', son: 'bell', mus: 'luto' }),
    P_L('monjas', { de: [.3, .4, 1.25], a: [.65, .55, 1.6], fx: 'ceniza', osc: .15, act: [{ sk: 'exhu', x: .82, y: 1.04, z: 3.2, f: -1, an: 'walk', vx: -7, v: 1.7, t: SOM }, { sk: 'huesudo', x: 1.02, y: 1.06, z: 3.2, f: -1, an: 'walk', vx: -8, v: 1.5, t: SOM }] }),
    P_L('norte', { de: [.4, .6, 1.1], a: [.55, .4, 1.4], s: 11, fx: 'sal humo', act: [{ sk: 'v_woman', x: .18, y: .97, z: 2.6, t: SOM }, { sk: 'v_oldman', x: .32, y: .98, z: 2.6, t: SOM, d: .4 }, { sk: 'v_hatman', x: .78, y: .98, z: 2.7, f: -1, t: SOM, d: .2 }, { sk: 'v_bearded', x: .9, y: .97, z: 2.6, f: -1, t: SOM }] }),
    P_L('ventana', { de: [.5, .6, 1.05], a: [.45, .4, 1.5], s: 10, son: 'stone', act: [tu({ x: .3, y: .93, z: 2.4 })] }),
    { q: 'f_titulo', de: [.5, .5, 1.05], a: [.6, .5, 1.35], s: 10, fx: 'ceniza humo', act: [tu({ x: .1, y: .95, z: 2.6, an: 'walk', vx: 16, v: .9 })] }],
  segundo: () => [
    P_L('funeral', { de: [.5, .25, 1], a: [.55, .3, 1.12], fx: 'lluvia', son: 'bell', mus: 'luto' }),
    { q: 'f_torre', de: [.3, .2, 1.8], a: [.4, .7, 1.4], s: 12, fx: 'lluvia rayo', act: [tu({ x: .5, y: .62, z: 2.2, an: 'climb', v: 1.6, t: SOM })] },
    { q: 'f_arrabal', de: [.3, .5, 1.1], a: [.7, .5, 1.5], fx: 'humo', act: [{ sk: 'v_hatman', x: .8, y: .9, z: 2.6, f: -1, t: SOM, luz: '#8fb0c0' }] },
    P_L('roble', { de: [.5, .5, 1.1], a: [.72, .35, 1.9], s: 12, fx: 'humo rojo', son: 'scream' })],
  hilo3: () => [P_L('monjas', { de: [.6, .5, 1.6], a: [.4, .5, 1.1], osc: .2, fx: 'sal' }), P_L('vieja', { de: [.45, .7, 1.5], a: [.52, .27, 1.15], fx: 'sal', son: 'bell2' })],
  hilo6: () => [P_L('roble', { de: [.3, .5, 1.05], a: [.7, .4, 1.7], s: 11, fx: 'humo', son: 'stone' }), { cara: 'eusebio', de: [.42, .5, 1], a: [.55, .5, 1.12] }, P_L('magdalena', { de: [.35, .16, 1.5], a: [.5, .2, 1], fx: 'sal' })],
  hilo9: () => [P_L('mula', { de: [.5, .5, 1.1], a: [.3, .7, 1.7], fx: 'ceniza' }), P_L('sodoma', { de: [.3, .5, 1.2], a: [.6, .5, 1.6], fx: 'ceniza rojo', act: [{ sk: 'v_hatman', x: .82, y: .9, z: 2.8, f: -1, t: SOM, luz: '#e8963a' }] }), P_L('bosque', { de: [.5, .5, 1.1], a: [.5, .4, 1.6], fx: 'rojo humo', son: 'roar', act: [{ sk: 'encina', x: .55, y: 1.02, z: 1.15, t: SOM }] })],
  hilo12: () => [P_L('bosque', { de: [.4, .5, 1.1], a: [.6, .4, 1.5], fx: 'humo' }), { cara: 'nina', de: [.42, .5, 1], a: [.55, .5, 1.12], son: 'bell2', fx: 'sal' }, P_L('norte', { de: [.6, .5, 1.5], a: [.4, .5, 1.05], fx: 'sal', act: [{ sk: 'v_oldman', x: .1, y: .97, z: 2.4, an: 'walk', vx: 14, t: SOM }] })],
  trece: () => [P_L('isla', { de: [.5, .6, 1.5], a: [.5, .5, 1.05], fx: 'humo ceniza', son: 'bell bell2' }), P_L('bosque', { de: [.5, .5, 1.1], a: [.5, .4, 1.5], fx: 'rojo tiembla', son: 'roar', act: [{ sk: 'encina', x: .5, y: 1.02, z: 1.3, t: SOM }] })],
  finD: () => [P_L('toledo', { de: [.6, .3, 1.8], a: [.5, .3, 1.1], fx: 'humo', son: 'bell', mus: 'luto', s: 12 }), P_L('roble', { de: [.72, .4, 1.8], a: [.5, .5, 1.05], fx: 'ceniza', son: 'bell', act: [.1, .24, .4, .56, .72, .86].map((x, i) => ({ sk: ['v_oldman', 'v_hatman', 'v_bearded'][i % 3], x, y: .98, z: 2.2, f: i % 2 ? 1 : -1, d: i * .2, t: SOM })) }), { q: 'f_aljibe', de: [.5, .3, 1.4], a: [.5, .6, 1.1], fx: 'humo', son: 'bell2', act: [{ sk: 'novia', x: .6, y: 1.05, z: 1.5, f: -1, al: .85 }] }, P_L('monjas', { de: [.6, .6, 1.5], a: [.5, .5, 1.05], osc: .2, fx: 'ceniza' }), P_L('magdalena', { de: [.65, .3, 1.7], a: [.42, .19, 1.05], son: 'bell' })],
  finS: () => [P_L('roble', { de: [.72, .4, 1.8], a: [.5, .5, 1.05], fx: 'rayo', son: 'slash stone', mus: 'luto' }), P_L('funeral', { de: [.5, .3, 1.1], a: [.5, .24, 1], fx: 'lluvia' }), P_L('norte', { de: [.5, .5, 1.4], a: [.5, .4, 1.05], fx: 'sal', act: [.15, .3, .7, .88].map((x, i) => ({ sk: ['v_woman', 'exhu', 'v_oldman', 'huesudo'][i], x, y: .98, z: 2.5, f: x > .5 ? -1 : 1, t: SOM })) }), P_L('ventana', { de: [.5, .4, 1.5], a: [.5, .5, 1.05], s: 12, act: [tu({ x: .5, y: .94, z: 2.3, t: SOM })] })],
  finL: () => [P_L('lagrimas', { de: [.42, .27, 1.9], a: [.45, .28, 1.1], fx: 'ceniza', mus: 'luto', son: 'bell2' }), P_L('tormenta', { de: [.4, .26, 1.5], a: [.5, .3, 1], fx: 'lluvia' }), P_L('isla', { de: [.5, .7, 1.8], a: [.5, .5, 1.05], fx: 'humo' }), P_L('magdalena', { de: [.35, .16, 1.6], a: [.5, .2, 1], fx: 'sal' })],
  epi: () => [P_L('isla', { de: [.4, .5, 1.1], a: [.6, .5, 1.4], fx: 'ceniza' }), P_L('vieja', { de: [.52, .3, 1.35], a: [.5, .25, 1] }), P_L('tormenta', { de: [.72, .4, 1.5], a: [.5, .3, 1], fx: 'lluvia' }), P_L('monjas', { de: [.3, .5, 1.4], a: [.7, .5, 1.2], osc: .1 }), P_L('mula', { de: [.4, .6, 1.4], a: [.7, .4, 1.1], fx: 'ceniza' }), { cara: 'nina', de: [.42, .5, 1], a: [.55, .5, 1.12], fx: 'sal' }]
};
// reparte los textos entre los planos; si faltan planos, repite desde el principio
const monta = (g, a) => { const L = typeof g === 'string' ? GUION[g]() : g; return a.map((t, i) => ({ ...L[i % L.length], ...(i >= L.length ? { son: null, mus: null } : {}), t })); };
// Cada jefe tiene su entrada y su despedida: cuadro, figura, tamaño y efectos
const ESCENA = {
  madre: ['c_lamento', { de: [.5, .24, 1], a: [.52, .26, 1.45], osc: .05, fx: 'ceniza' }, 1.5, 'humo'], cargador: ['c_infierno', { de: [.2, .5, 1.1], a: [.7, .5, 1.5], fx: 'ceniza' }, 1.5, 'ceniza tiembla'], novia: ['f_aljibe', { de: [.5, .2, 1.3], a: [.5, .7, 1.5], fx: 'humo' }, 1.35, 'humo sal'], demonio: ['c_infierno', { de: [.8, .5, 1.8], a: [.4, .4, 1.1], fx: 'ceniza rojo' }, 1.5, 'ceniza rojo tiembla'],
  campanero: ['f_torre', { de: [.4, .7, 1.8], a: [.4, .3, 1.1], fx: 'rayo lluvia' }, 1.4, 'rayo lluvia'], hidalgo: ['c_ventana', { de: [.5, .4, 1.6], a: [.6, .5, 1.1], osc: .3 }, 1.7, 'humo'], zarza: ['c_bosque', { de: [.5, .6, 1.8], a: [.5, .4, 1.1], fx: 'humo' }, 1.6, 'humo tiembla'], encina: ['c_roble', { de: [.72, .35, 1.9], a: [.6, .5, 1.05], fx: 'rojo ceniza' }, 1.2, 'rojo tiembla rayo']
};
UI.entrada = function (B, fin) {
  const m = B.D.cap ? +B.k.slice(3) : 0, V = VOCES[B.k] || [[]], L = V[G.S.voto] || V[0], [q, o, z, fx] = ESCENA[B.k] || ['f_' + G.room.zone, { de: [.4, .5, 1.1], a: [.6, .5, 1.5], osc: .25, fx: 'ceniza' }, 1.9, 'humo'], fig = { sk: B.sk, x: .64, y: 1, z, f: -1, zv: .16 };
  Cine.ver(m ? [{ cara: B.k, de: [.42, .5, 1], a: [.55, .5, 1.12], son: 'redoble', voz: B.D.boss, t: L[0] || HOMBRES[m].p }, { q, ...o, act: [{ ...fig, t: SOM }, tu({ x: .16, y: 1, z: 1.9, t: SOM })], voz: B.D.boss, t: L[1] || 'No me acuerdo de cómo me llamo. De lo demás, sí.' }]
    : [{ q, ...o, son: 'redoble', act: [tu({ x: .08, y: .97, z: 2, an: 'walk', vx: 9, v: .9, t: SOM })], voz: B.D.boss, t: L[0] }, { q, de: [.5, B.k === 'madre' ? .28 : .5, 1.3], a: [.5, B.k === 'madre' ? .25 : .45, 1.55], osc: .3, fx, son: 'roar', act: [{ ...fig, x: .7, an: 'rugir', v: 2 }], voz: B.D.boss, t: L[1] || L[0] }], fin);
};
UI.despide = function (B) {
  const [q, , z, fx] = ESCENA[B.k] || ['f_' + G.room.zone, 0, 1.8, 'ceniza'], L = VOCES[B.k][1]; Cine.ver(L.map((t, i) => ({ q, de: [.5, B.k === 'madre' ? .26 : .5, 1.5 - i * .2], a: [.5, B.k === 'madre' ? .24 : .45, 1.3 - i * .2], osc: .3, fx: fx.replace(/tiembla|rojo|rayo/g, '') + ' ceniza', voz: B.D.boss, t, act: [{ sk: B.sk, x: .72, y: .95, z, f: -1, an: AN[B.sk].stun ? 'stun' : 'hurt', v: 2.4, al: 1 - i * .45 }, tu({ x: .24, y: 1, z: 2, an: i ? 'llanto' : 'idle', v: 4 })] })), null);
};
