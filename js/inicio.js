// Entrada de teclado, ratón y tacto, y arranque del bucle.
addEventListener('keydown', e => { if (UI.cap) { e.preventDefault(); return UI.cap(e.code); } const a = In.map[e.code]; if (!a || e.ctrlKey || e.metaKey) return; e.preventDefault(); Snd.init(); if (G.ui) { if (!e.repeat || a === 'up' || a === 'down') UI.key(a); return; } if (!e.repeat) In.down(a); });
addEventListener('keyup', e => { const a = In.map[e.code]; if (a) In.up(a); });
// el resto de la mezcla de retratos se prepara en ratos libres
setTimeout(() => { for (const k in RET) setTimeout(() => retrato(k), 60 * Object.keys(RET).indexOf(k)); }, 1500);
addEventListener('blur', () => { In.clear(); if (G.state === 'play' && !G.ui && G.pl.st !== 'dead') UI.pause(); });
$('#menu').addEventListener('click', e => { Snd.init(); const b = e.target.closest('button[data-i]'); if (b) UI.pick(+b.dataset.i); });
$('#menu').addEventListener('pointermove', e => { const b = e.target.closest('button[data-i]'); if (b && UI.items && +b.dataset.i !== UI.i) { UI.i = +b.dataset.i; UI.focus(); } });
$('#pausa').onclick = () => { if (!G.ui) UI.pause(); };
document.body.classList.toggle('tactil', UI.touch);
addEventListener('touchstart', () => { UI.touch = true; document.body.classList.add('tactil'); }, { once: true, passive: true });
{ // controles táctiles
  const st = $('#stick'), kn = $('#stick i'); let id = null; const mv = e => { const r = st.getBoundingClientRect(), x = (e.clientX - r.left - r.width / 2) / r.width * 2, y = (e.clientY - r.top - r.height / 2) / r.height * 2; kn.style.transform = `translate(${clamp(x, -1, 1) * 34}px,${clamp(y, -1, 1) * 34}px)`; for (const [k, v] of [['left', x < -.28], ['right', x > .28], ['up', y < -.5], ['down', y > .5]]) if (v !== !!In.h[k]) { if (v) { if (!UI.key(k)) In.down(k); } else In.up(k); } };
  st.onpointerdown = e => { Snd.init(); id = e.pointerId; st.setPointerCapture(id); mv(e); }; st.onpointermove = e => { if (e.pointerId === id) mv(e); }; st.onpointerup = st.onpointercancel = () => { id = null; kn.style.transform = ''; for (const k of ['left', 'right', 'up', 'down']) In.up(k); };
  document.querySelectorAll('[data-a]').forEach(b => { b.onpointerdown = e => { e.preventDefault(); Snd.init(); if (!UI.key(b.dataset.a)) In.down(b.dataset.a); }; b.onpointerup = b.onpointercancel = b.onpointerleave = () => In.up(b.dataset.a); b.oncontextmenu = e => e.preventDefault(); });
}
{ // arranque
  G.g = $('#c').getContext('2d'); let last = 0, acc = 0; const loop = n => { requestAnimationFrame(loop); In.pad(); acc += Math.min(100, n - last); last = n; let k = 0; while (acc >= 16.6 && k++ < 5) { G.step(); acc -= 16.667; } if (!window.QA) { G.draw(); G.warm(3); } };
  const go = d => { if (d && d.S && !UI.load()) { G.S = d.S; UI.save(); } G.pl = new Player(); UI.title(); requestAnimationFrame(loop); }, h = window.claude && window.claude.hot; if (h && h.snapshot) h.snapshot(() => ({ S: G.S })); imgListas.then(() => h && h.ready ? h.ready(go) : go(h && h.data));
}
