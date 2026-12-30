// Física, protagonista, enemigos, jefes y proyectiles. 60 pasos por segundo.
const T = 16, GR = .36;
// Salto: impulso, segundo impulso, carrera, cuadros de cortesía al salir de un borde y ayuda al llegar justa
const SALTO = { v: 7, v2: 6.3, run: 2.3, coy: 10, ayuda: true };
class Body {
  constructor(x, y, w, h) { Object.assign(this, { x, y, w, h, vx: 0, vy: 0, g: false, face: 1, t: 0 }); }
  get box() { return [this.x - this.w / 2, this.y - this.h, this.w, this.h]; }
  sol(x, y) { return G.sol(Math.floor(x / T), Math.floor(y / T)); }
  move(drop) {
    const n = Math.ceil(Math.max(Math.abs(this.vx), Math.abs(this.vy), 1) / 7), hw = this.w / 2; this.hitX = 0;
    for (let k = 0; k < n; k++) {
      if (this.vx) { this.x += this.vx / n; const s = Math.sign(this.vx), ex = this.x + s * hw; let c = false; for (let y = this.y - 2; y > this.y - this.h; y -= 8) if (this.sol(ex, y)) c = true; if (this.sol(ex, this.y - this.h + 1)) c = true; if (c) { this.x = s > 0 ? Math.floor(ex / T) * T - hw - .01 : (Math.floor(ex / T) + 1) * T + hw + .01; this.hitX = s; this.vx = 0; } }
      const py = this.y; this.y += this.vy / n; this.g = false;
      if (this.vy >= 0) { const ty = Math.floor(this.y / T); for (const X of [this.x - hw + 1, this.x, this.x + hw - 1]) { const tx = Math.floor(X / T); if (G.sol(tx, ty) || (!drop && G.tile(tx, ty) === 2 && py <= ty * T + .01)) { this.y = ty * T; this.fall = this.vy; this.vy = 0; this.g = true; break; } } }
      else for (const X of [this.x - hw + 1, this.x + hw - 1]) if (this.sol(X, this.y - this.h)) { this.y = (Math.floor((this.y - this.h) / T) + 1) * T + this.h + .01; this.vy = 0; break; }
    }
  }
}
const hitBB = (a, b) => a[0] < b[0] + b[2] && a[0] + a[2] > b[0] && a[1] < b[1] + b[3] && a[1] + a[3] > b[1];

const CU = {
  diente: ['Diente de leche', 'Las lágrimas recogidas valen un 40 % más.'], acacia: ['Espina de acacia', 'Recibes un 20 % menos de daño.'], parpado: ['Párpado de cera', 'La guardia para golpes durante más tiempo.'],
  sal: ['Sal de Salmuera', 'Cada golpe acertado da el doble de duelo.'], hueso: ['Falange de sepulturera', 'La espada hiere un 20 % más.'], mecha: ['Mecha de difunto', 'Los cirios curan un 50 % más.'],
  tizon: ['Tizón del convento', 'El tajo cargado deja una llamarada donde cae.'],
  espejo: ['Cuenta de azogue', 'Tras rodar o volar, tu siguiente golpe hiere un 60 % más.'], clavo: ['Clavo de Cristo', 'El tajo cargado se prepara en la mitad de tiempo.'], ceniza: ['Ceniza bendita', 'Cada enemigo que cae te devuelve algo de vida.'], badajo: ['Badajo de plata', 'Cada parada suelta un toque que hiere a tu alrededor.']
};
const has = b => G.S.eq.includes(b);
class Player extends Body {
  constructor() { super(0, 0, 12, 34); this.st = 'idle'; this.an = 'idle'; this.at = 0; this.inv = 0; this.rip = 0; this.coy = 0; this.dj = false; this.combo = 0; this.cd = 0; this.safe = null; this.tr = null; this.still = 0; this.sash = [new Cinta(12, 2.9, 3.4), new Cinta(9, 2.7, 2.6)]; this.reset(); }
  tran(an, n, at = 0) { this.tr = { an, n, t: at * n }; }
  reset() { this.hp = this.mhp; this.du = Math.min(this.mdu, this.du ?? 0); this.ci = this.mci; }
  get sk() { return voto().sk; }
  get mhp() { return 100 + voto().hp + G.S.up.vida * 18 + G.S.dolor * 25; } get mdu() { return 60 + G.S.up.duelo * 20; } get mci() { return 2 + G.S.up.cirio + G.S.cirio; }
  get dmg() { return 12 * voto().dmg * (1 + G.S.up.filo * .22) * (has('hueso') ? 1.2 : 1); }
  set(s, t = 0) { this.st = s; this.t = t; this.hits = new Set(); this.done = false; this.pd = false; }
  update() {
    const I = In, S = G.S, V = voto(); this.t++; if (V.abanico && G.t % 24 === 0 && this.du < this.mdu) this.du++; if (this.inv > 0) this.inv--; if (this.rip > 0) this.rip--; if (this.cd > 0) this.cd--; if (this.esp > 0) this.esp--;
    const dir = (I.h.right ? 1 : 0) - (I.h.left ? 1 : 0); let grav = 1, drop = false;
    if (this.g) { this.coy = SALTO.coy; this.dj = S.ab.tacon; this.vd = false; if (!this.hz && this.st === 'idle' && G.tile(Math.floor(this.x / T), Math.floor(this.y / T)) === 1 && G.t % 20 === 0) this.safe = [this.x, this.y]; } else if (this.coy) this.coy--;
    const st = this.st;
    if (st === 'idle') {
      if (this.g) { if (dir && dir === -Math.sign(this.vx) && Math.abs(this.vx) > 1.1) { this.tran('turn', 10); G.dust(this.x, this.y, 5); } else if (!dir && Math.abs(this.vx) > 1.7 && this.an === 'run') { this.tran('brake', 15); G.dust(this.x + this.face * 6, this.y, 4); } else if (dir && this.an === 'idle' && !this.tr) this.tran('start', 7); }
      this.vx = lerp(this.vx, dir * SALTO.run, this.g ? .3 : .17); if (dir) this.face = dir;
      const tx = Math.floor(this.x / T), ty = Math.floor((this.y - 8) / T);
      if (I.h.up && G.lad(tx, ty) || I.h.down && G.lad(tx, Math.floor((this.y + 4) / T)) && !G.sol(tx, Math.floor((this.y + 4) / T))) { this.set('climb'); this.x = tx * T + 8; this.vx = this.vy = 0; if (I.h.down) this.y += 3; }
      else if (I.p.dodge && !this.g && !this.coy && S.ab.vuelo && !this.vd) { I.take('dodge'); this.vd = true; if (dir) this.face = dir; this.set('vuelo'); Snd.fx('vuelo'); for (let i = 0; i < 10; i++) G.part(this.x, this.y - 10 - i * 3, -this.face * (1 + Math.random() * 2), 0, 22, i & 1 ? '#b4ead6' : '#ffffff', 0); }
      else if (I.p.dodge && this.cd === 0 && this.g && I.take('dodge')) { if (dir) this.face = dir; this.set('dodge'); Snd.fx('dodge'); G.dust(this.x, this.y, 6); }
      else if (I.p.parry && this.g && I.take('parry')) { const e = G.ents.filter(e => e.foe && e.hp > 0 && ['wind', 'atk'].includes(e.st) && Math.abs(e.x - this.x) < 90).sort((a, b) => Math.abs(a.x - this.x) - Math.abs(b.x - this.x))[0]; if (e && !dir) this.face = Math.sign(e.x - this.x) || this.face; this.set('parry'); }
      else if (I.h.jump && I.h.down && this.g && I.p.jump && G.tile(tx, Math.floor(this.y / T)) === 2) { I.take('jump'); drop = true; this.y += 2; this.coy = 0; this.vy = 1; }
      else if (I.p.jump && (this.coy || this.dj)) { I.take('jump'); if (!this.coy) { this.dj = false; this.vy = -SALTO.v2; Snd.fx('jump2'); for (let i = 0; i < 12; i++) G.part(this.x + (i - 6) * 2, this.y, (i - 6) * .22, .5 + Math.random(), 22, i & 1 ? '#fbe292' : '#ee5b48', .02); } else { this.vy = -SALTO.v; Snd.fx('jump'); G.dust(this.x, this.y, 4); } this.coy = 0; this.g = false; }
      else if (I.p.atk) { I.take('atk'); const f = G.ents.find(e => e.stunned && Math.abs(e.x - this.x) < 46 && Math.abs(e.y - this.y) < 30); if (f) return this.exec(f); if (I.h.up) this.set('up'); else if (!this.g) this.set(I.h.down && S.ab.estocada ? 'plunge' : 'air'); else { this.combo = 0; this.set('atk1'); } if (this.st === 'plunge') { this.vy = -2; this.vx = 0; } }
      else if (I.p.heal && this.g && this.ci > 0 && this.hp < this.mhp && I.take('heal')) this.set('heal');
      else if (I.p.cast) { I.take('cast'); if (I.h.up && S.ab.quejio && this.du >= 35) this.set('quejio'); else if (this.du >= V.rezo) this.set('cast'); else G.toast('Falta duelo: hiere para llorar'); }
      else if (I.p.use) { const f = G.ents.find(e => e.stunned && Math.abs(e.x - this.x) < 46); if (f) { I.take('use'); return this.exec(f); } const u = G.usable(); if (u && this.g) { I.take('use'); u.use(); } }
      const run = this.g && Math.abs(this.vx) > .4 && dir; this.still = run || !this.g ? 0 : this.still + 1;
      if (!this.g) { this.tr = null; this.an = 'jump'; this.at = clamp((this.vy + 7) / 13, 0, .99); }
      else if (this.tr && this.tr.t < this.tr.n && !(this.tr.an === 'brake' && dir) && !(this.tr.an === 'soft' && dir && this.tr.t > 3)) { this.an = this.tr.an; this.at = this.tr.t++ / this.tr.n; }
      else { this.tr = null; const L = this.still % 460; if (run) { this.an = 'run'; this.at = (this.at + Math.abs(this.vx) * .0165) % 1; if (this.t % 15 === 0) Snd.fx('step'); } else if (L > 330 && L < 460) { this.an = 'llanto'; this.at = (L - 330) / 130; if (L === 400) G.part(this.x + this.face * 5, this.y - 34, 0, .3, 50, '#c92b32', .05); } else { this.an = 'idle'; this.at = this.still / 120 % 1; } }
      if (this.vy < -3 && !I.h.jump) this.vy *= .88;
    } else if (/^(atk|up|air)/.test(st)) {
      const N = Math.round({ atk1: 21, atk2: 21, atk3: 29, up: 23, air: 20 }[st] * V.vel), q = this.t / N, A = V.alc; this.an = st; this.at = Math.min(.999, q < .26 ? q / .26 * .37 : .37 + (q - .26) / .74 * .63);
      if (this.g) this.vx = st === 'air' ? this.vx * .8 : q > .2 && q < .42 ? this.face * (st === 'atk3' ? 3.4 : 1.3) : this.vx * .72; else this.vx = lerp(this.vx, dir * 1.9, .1);
      if (this.t === Math.round(N * .26)) { Snd.fx(st === 'atk3' ? 'heavy' : 'slash'); G.fxs.push({ k: { atk1: 'a', atk2: 'b', atk3: 'thrust', up: 'up', air: 'air' }[st], t: 0, own: this, f: this.face, dx: st === 'atk3' ? 14 : 4, dy: st === 'up' ? -34 : -23 }); }
      if (q > .25 && q < .6) { const f = this.face, b = { atk1: [-12, -52, 62 + A, 50], atk2: [-12, -52, 62 + A, 50], atk3: [-12, -44, 72 + A, 36], up: [-28, -84 - A, 64, 64 + A], air: [-14, -56, 62 + A, 70] }[st]; this.strike([f > 0 ? this.x + b[0] : this.x - b[0] - b[2], this.y + b[1], b[2], b[3]], this.dmg * (st === 'atk3' ? 1.7 : 1), st === 'atk3' ? 3.4 : 1.6); }
      if (q > .56 && (st === 'atk1' || st === 'atk2') && I.p.atk && I.take('atk')) { if (dir) this.face = dir; this.set(I.h.up ? 'up' : st === 'atk1' ? 'atk2' : 'atk3'); }
      else if ((q > .48 || q < .2) && this.g && this.cd === 0 && I.p.dodge && I.take('dodge')) { if (dir) this.face = dir; this.set('dodge'); Snd.fx('dodge'); }
      else if ((q > .6 || q < .2) && this.g && I.p.parry && I.take('parry')) this.set('parry'); else if (q > .62 && this.g && I.p.jump) this.set('idle');
      else if (q >= 1 && this.g && I.h.atk && st !== 'air') this.set('carga');
      else if (q >= 1 || (st === 'air' && this.g && q > .5)) this.set('idle');
    } else if (st === 'plunge') { this.an = 'plunge'; this.at = this.t / 8 % 1; if (this.t > 8) { this.vy = 9; grav = 0; this.inv = Math.max(this.inv, 2); this.strike([this.x - 14, this.y - 20, 28, 34], this.dmg * 1.6, 2); }
      if (this.g && this.t > 4) { this.set('land'); G.shake = 6; Snd.fx('slam'); G.dust(this.x, this.y, 16); this.strike([this.x - 38, this.y - 22, 76, 26], this.dmg, 2.4); G.breakFloor(this.x, this.y); } }
    else if (st === 'carga') { const n = has('clavo') ? 16 : 32; this.an = 'carga'; this.at = Math.min(.99, this.t / n); this.vx *= .7; if (dir) this.face = dir; const a = Math.random() * TAU; G.part(this.x + Math.cos(a) * 26, this.y - 22 + Math.sin(a) * 26, -Math.cos(a) * 1.6, -Math.sin(a) * 1.6, 15, this.t >= n ? '#fff3c8' : '#c92b32', 0); if (this.t === n) { Snd.fx('listo'); G.fxs.push({ k: 'flash', t: 0, x: this.x - this.face * 16, y: this.y - 30 }); }
      if (this.g && this.cd === 0 && I.take('dodge')) { this.set('dodge'); Snd.fx('dodge'); } else if (!I.h.atk || !this.g) { In.p.atk = 0; this.set(this.t >= n && this.g ? 'tajo' : 'idle'); } }
    else if (st === 'tajo') { const N = 38, q = this.t / N; this.an = 'tajo'; this.at = Math.min(.99, q); this.vx = q < .26 ? this.face * 4.2 : this.vx * .78; if (this.t === 6) { Snd.fx('heavy'); G.shake = 4; G.fxs.push({ k: 'tajo', t: 0, own: this, f: this.face, dx: 10, dy: -28 }); } if (q > .15 && q < .46) { this.strike([this.face > 0 ? this.x - 18 : this.x - 66 - V.alc, this.y - 74, 84 + V.alc, 74], this.dmg * 3, 5); if (has('tizon') && this.t === 12) G.shots.push({ k: 'pilar', im: 'bomba', fr: 1, x: this.x + this.face * 62, y: this.y, vx: this.face * .01, vy: 0, w: 40, h: 34, dmg: this.dmg * 1.4, t: 0, life: 26, hits: new Set() }); } if (q >= 1) this.set('idle'); }
    else if (st === 'vuelo') { this.an = 'vuelo'; this.at = Math.min(.99, this.t / 15); this.vx = this.face * 5.4; this.vy = 0; grav = 0; if (this.t % 2 === 0) G.fxs.push({ k: 'ghost', an: 'vuelo', t: 0, x: this.x, y: this.y, f: this.face, at: this.at }); if (this.t > 14 || this.hitX) { this.vx = this.face * 2.2; this.set('idle'); this.esp = 40; } }
    else if (st === 'land') { this.an = 'land'; this.at = 0; this.vx *= .7; if (this.t > 15) { this.set('idle'); this.tran('rise', 16, .3); } }
    else if (st === 'dodge') { this.an = 'dodge'; this.at = Math.min(.99, this.t / 27); this.vx = this.face * lerp(V.rueda ? 5.7 : 4.7, 1.8, this.t / 27); if (this.t % 3 === 0) { G.fxs.push({ k: 'ghost', t: 0, x: this.x, y: this.y, f: this.face, at: this.at }); } if (this.t > 27) { this.set('idle'); this.cd = 8; this.esp = 40; } }
    else if (st === 'parry') { this.an = 'parry'; this.at = Math.min(.99, this.t / 8); this.vx *= .7; if (this.rip && I.p.atk) { I.take('atk'); this.set('atk3', 7); } else if (this.t > (this.rip ? 18 : 25)) this.set('idle'); }
    else if (st === 'heal') { this.an = 'heal'; this.at = Math.min(.99, this.t / 52); this.vx *= .7; if (this.t === 30) { this.ci--; const v = 42 * (1 + G.S.up.cirio * .06) * (has('mecha') ? 1.5 : 1); this.hp = Math.min(this.mhp, this.hp + v); Snd.fx('heal'); for (let i = 0; i < 26; i++) G.part(this.x + (Math.random() - .5) * 26, this.y - Math.random() * 40, 0, -.5 - Math.random(), 40, '#ffd98a', -.005); } if (this.t > 52) this.set('idle'); }
    else if (st === 'cast') { this.an = 'cast'; this.at = Math.min(.99, this.t / 34); this.vx *= .7; if (!this.g) { grav = .25; this.vy *= .8; } if (this.t === 17) { this.du -= V.rezo; Snd.fx('cast'); for (const vy of V.abanico ? [-1.5, 0, 1.5] : [0]) G.shots.push({ k: 'saeta', x: this.x + this.face * 20, y: this.y - 25, vx: this.face * 6.4, vy, w: 34, h: 18, dmg: 24 * (1 + G.S.up.filo * .22) * V.mag * (V.abanico ? .6 : 1), fr: 1, t: 0, life: 70, hits: new Set() }); G.shake = 3; } if (this.t > 34) this.set('idle'); }
    else if (st === 'quejio') { this.an = 'heal'; this.at = Math.min(.75, this.t / 50); this.vx *= .7; if (this.t === 22) { this.du -= 35; Snd.fx('scream'); G.shake = 12; for (let i = 0; i < 40; i++) G.part(this.x, this.y - 26, Math.cos(i) * 4, Math.sin(i) * 3, 26, '#fff2dc', 0); G.rings.push({ x: this.x, y: this.y - 24, r: 0, max: 130, fr: 1, sp: 5 }); this.hits = new Set(); this.strike([this.x - 125, this.y - 100, 250, 130], this.dmg * 3.2, 4); this.inv = 30; } if (this.t > 52) this.set('idle'); }
    else if (st === 'climb') { grav = 0; const c = (I.h.down ? 1 : 0) - (I.h.up ? 1 : 0); this.vy = c * 1.7; this.vx = 0; this.an = 'climb'; if (c) this.at = (this.at + .025) % 1; drop = true; const tx = Math.floor(this.x / T); if (I.p.jump) { I.take('jump'); this.vy = -4; this.set('idle'); } else if (!G.lad(tx, Math.floor((this.y - 6) / T)) || (this.g && c > 0 && this.t > 8)) this.set('idle'); if (dir) this.face = dir; }
    else if (st === 'hurt') { this.an = 'hurt'; this.at = 0; if (this.g && this.t > 4) this.vx *= .8; if (this.t > 20) this.set('idle'); }
    else if (st === 'exec') { // tres remates: estocada, decapitación y mandoble
      const e = this.ex, N = 84, H = 36; this.an = this.exan; this.at = Math.min(.99, this.t / N); this.vx = 0; this.inv = 10; G.zoomT = 1.6; e.vx = 0;
      if (this.t === 12) Snd.fx('slash'); if (this.t === H) { Snd.fx('exec'); G.stop = 14; G.shake = 9; G.fxs.push({ k: { ex1: 'thrust', ex2: 'b', ex3: 'a' }[this.exan], t: 0, own: this, f: this.face, dx: 10, dy: -24 }); G.blood(e.x, e.y - e.h * .6, 60, this.exan === 'ex3' ? 0 : this.face); if (this.exan === 'ex1') e.vx = 0; }
      if (this.t > H && this.t < 52 && this.exan === 'ex1' && this.t % 3 === 0) G.blood(e.x, e.y - e.h * .5, 5, this.face);
      if (this.t === (this.exan === 'ex1' ? 56 : H + 1)) { e.kill(true); G.blood(e.x, e.y - e.h * .7, 30, this.face); this.du = Math.min(this.mdu, this.du + 22); this.hp = Math.min(this.mhp, this.hp + 8); }
      if (this.t > N) { this.set('idle'); G.zoomT = 1; } }
    else if (st === 'pray') { this.an = 'kneel'; this.at = this.t / 100 % 1; this.vx = 0; if (!G.ui && this.t > 10) { this.set('idle'); this.tran('rise', 26); } }
    else if (st === 'dead') { this.an = 'dead'; this.at = Math.min(.99, this.t / 70); this.vx *= .9; if (this.t === 95) G.deathScreen(); }
    this.vy = Math.min(this.vy + GR * grav, 8.5); const pg = this.g, vy0 = this.vy; this.move(drop); if (SALTO.ayuda && !this.g && !drop && st !== 'climb' && st !== 'dead') this.borde(vy0); if (this.g && !pg && this.fall > 4) { if (this.st === 'idle') this.tran('soft', 13); Snd.fx('land'); G.dust(this.x, this.y, 4); }
    this.x = clamp(this.x, 7, G.room.w * T - 7);
    if (st !== 'dead' && st !== 'exec') { if (G.tile(Math.floor(this.x / T), Math.floor((this.y - 5) / T)) === 4) this.spike(); }
  }
  // si los pies rozan el canto de una repisa o una tabla, sube el último palmo
  borde(v) {
    const s = this.hitX, ty = Math.floor((this.y - 1) / T), top = ty * T, d = this.y - top; if (d > 7 || v < -3) return;
    const libre = X => !this.sol(X, top - 1) && !this.sol(X, top - 17) && !this.sol(X, top - 33);
    if (s && this.sol(this.x + s * (this.w / 2 + 2), this.y - 1) && libre(this.x + s * (this.w / 2 + 2)) && libre(this.x)) { this.y = top; this.x += s * 3; this.vy = 0; this.fall = 0; this.g = true; }
    else if (v >= 0 && v < 2 && G.tile(Math.floor(this.x / T), ty) === 2 && libre(this.x)) { this.y = top; this.vy = 0; this.fall = 0; this.g = true; }
  }
  spike() { if (this.sp) return; this.sp = true; this.hp -= 18 * dif()[2]; Snd.fx('hurt'); G.blood(this.x, this.y - 10, 24, 0); G.shake = 8; if (this.hp <= 0) { this.sp = false; return this.die(); } this.set('hurt'); this.vy = -3; G.fade(() => { [this.x, this.y] = this.safe || G.entry; this.vx = this.vy = 0; this.inv = 60; this.sp = false; this.set('idle'); }); }
  exec(e) { this.ex = e; e.locked = true; this.face = Math.sign(e.x - this.x) || this.face; { const X = e.x - this.face * 34; if (![-6, 6].some(o => [4, 20, 33].some(h => this.sol(X + o, this.y - h))) && (this.sol(X, this.y + 4) || G.tile(Math.floor(X / T), Math.floor((this.y + 4) / T)) === 2)) this.x = X; } this.exan = { cirial: 'ex2', flag: 'ex1', exhu: 'ex2', costal: 'ex3', beata: 'ex1', galgo: 'ex1', salinero: 'ex3', tambor: 'ex2', huesudo: 'ex2', hereje: 'ex1' }[e.k] || 'ex3'; if (this.exan === this.lastEx) this.exan = 'ex' + (+this.exan[2] % 3 + 1); this.lastEx = this.exan; this.set('exec'); }
  strike(b, d, kb) {
    this.caja = { b, t: G.t };
    let any = false; if (this.rip) d *= 2.2; if (this.esp > 0 && has('espejo')) d *= 1.6; for (const e of G.ents) if (e.k === 'jarra' && !e.gone && hitBB(b, [e.x - 6, e.y - 15, 12, 15])) e.rompe();
    for (const e of G.ents) if (e.hp > 0 && !e.locked && !e.nada && e.foe && !this.hits.has(e) && hitBB(b, e.box)) { this.hits.add(e); any = true; e.damage(d, this.face, kb); this.du = Math.min(this.mdu, this.du + (has('sal') ? 8 : 4)); if (voto().robo) this.hp = Math.min(this.mhp, this.hp + voto().robo); if (this.st === 'plunge') { this.vy = -5; this.set('idle'); this.dj = G.S.ab.tacon; } }
    if (any) { G.stop = this.rip ? 9 : 4; G.shake = this.rip ? 8 : 2.5; this.rip = 0; Snd.fx('hit'); }
    for (const s of G.shots) if (!s.fr && s.brk && hitBB(b, [s.x - 7, s.y - 7, 14, 14])) { s.dead = true; Snd.fx('stone'); G.spark(s.x, s.y, 8); }
  }
  hit(d, sx, o = {}) {
    if (this.st === 'dodge' && this.t < 11 && !this.pd && !this.sp && o.src !== undefined) { this.pd = true; this.esp = 60; this.du = Math.min(this.mdu, this.du + 8); G.slow = 26; Snd.fx('listo'); G.fxs.push({ k: 'flash', t: 0, x: this.x, y: this.y - 24 }); }
    if (this.inv > 0 || this.sp || ['dead', 'exec', 'pray'].includes(this.st) || (this.st === 'dodge' && this.t < 23)) return false;
    const front = Math.sign(sx - this.x) === this.face || Math.abs(sx - this.x) < 12;
    if (this.st === 'parry' && !o.un && front && this.t < voto().par + (has('parpado') ? 7 : 0)) { Snd.fx('parry'); G.stop = 12; G.shake = 6; this.rip = 45; this.inv = 24; this.t = 6; this.du = Math.min(this.mdu, this.du + 8); G.spark(this.x + this.face * 14, this.y - 28, 26); G.fxs.push({ k: 'flash', t: 0, x: this.x + this.face * 14, y: this.y - 28 }); o.src?.parried?.(); G.S.paradas = (G.S.paradas || 0) + 1; if (G.S.paradas >= 25) logro('parada'); if (has('badajo')) { G.rings.push({ x: this.x, y: this.y - 24, r: 0, max: 80, fr: 1, sp: 5 }); Snd.fx('bell2'); this.hits = new Set(); const r = this.rip; this.rip = 0; this.strike([this.x - 78, this.y - 80, 156, 90], this.dmg * .8, 2); this.rip = r; G.stop = 12; } return 'parry'; }
    d *= dif()[2] * (1 + (G.S.ronda || 0) * .25); if (has('acacia')) d *= .8; this.hp -= d; Snd.fx('hurt'); G.stop = 6; G.shake = 7; G.blood(this.x, this.y - 24, 18, Math.sign(this.x - sx)); if (this.hp <= 0) { this.die(); return true; }
    if (voto().firme && d < 22 && /^(atk|up|air|carga|tajo)/.test(this.st)) { this.inv = 34; return true; }
    this.inv = 58; this.set('hurt'); this.face = Math.sign(sx - this.x) || this.face; this.vx = -this.face * 2.6; this.vy = -2.6; G.zoomT = 1; return true;
  }
  die() { this.hp = 0; this.set('dead'); Snd.fx('die'); Snd.play(null); G.zoomT = 1.35; }
  draw(g) { if (this.inv > 0 && this.st !== 'exec' && this.inv < 56 && (this.inv >> 2) & 1 && this.st !== 'dodge') return; const x = this.x, y = this.y + 1, f = blended(this, this.sk, this.an, this.at) || frame(this.sk, this.an, this.at, this.an === 'plunge' ? { lift: 0 } : null);
    if (this.rt !== G.t) { this.rt = G.t; const X = x + f.wa[0] * this.face, Y = y + f.wa[1], w = G.room.zone === 'torre' ? -2.4 : -1; const fl = this.g ? this.y - 1.5 : 1e9; this.sash[0].update(X, Y, this.face, w, fl); this.sash[1].update(X + this.face, Y + 1, this.face, w * 1.3, fl); }
    this.sash[1].draw(g, ['#0d0812', '#33060f', '#5c0c1c', '#8e1626', '#8e1626']); drawFrame(g, f, x, y, this.face); this.sash[0].draw(g, ['#0d0812', '#5c0c1c', '#8e1626', '#bf2830', '#e34a3a']); }
}

const FO = {
  cirial: { hp: 44, w: 16, h: 38, sp: .55, see: 140, rng: 48, wind: 36, atk: 30, cd: 46, dmg: 16, box: [0, -62, 60, 60], tears: 16 },
  flag: { hp: 34, w: 14, h: 36, sp: 1.25, see: 170, rng: 66, wind: 28, atk: 28, cd: 40, dmg: 14, box: [0, -58, 62, 50], tears: 15, lunge: 3.4 },
  exhu: { hp: 38, w: 14, h: 36, sp: .7, see: 130, rng: 38, wind: 26, atk: 26, cd: 34, dmg: 15, box: [0, -58, 44, 56], tears: 14, rise: 1 },
  costal: { hp: 120, w: 26, h: 52, sp: .5, see: 160, rng: 60, wind: 50, atk: 36, cd: 60, dmg: 27, box: [0, -84, 80, 84], tears: 48, poise: 50, wave: 1, heavy: 1 },
  beata: { hp: 30, w: 16, h: 36, sp: .6, see: 210, rng: 190, wind: 46, atk: 24, cd: 84, dmg: 13, tears: 20, cast: 1 },
  quer: { hp: 20, w: 18, h: 18, sp: 1, see: 170, rng: 120, wind: 26, atk: 46, cd: 70, dmg: 12, tears: 12, fly: 1 },
  galgo: { hp: 26, w: 30, h: 26, sp: 2.3, see: 210, rng: 96, wind: 24, atk: 30, cd: 52, dmg: 13, box: [-4, -34, 39, 32], tears: 14, lunge: 5.4, salto: 3.1, larga: 1 },
  salinero: { hp: 62, w: 18, h: 40, sp: .5, see: 160, rng: 66, wind: 34, atk: 32, cd: 50, dmg: 19, box: [0, -46, 71, 34], tears: 26, guard: 1, lunge: 2 },
  tambor: { hp: 36, w: 16, h: 38, sp: .5, see: 220, rng: 150, wind: 34, atk: 30, cd: 96, dmg: 10, tears: 24, beat: 1 },
  huesudo: { hp: 34, w: 16, h: 38, sp: .8, see: 150, rng: 40, wind: 26, atk: 24, cd: 40, dmg: 15, box: [0, -40, 26, 38], tears: 18, rise: 1, lunge: 3.2 },
  gata: { hp: 40, w: 34, h: 26, sp: 2.4, see: 220, rng: 110, wind: 22, atk: 32, cd: 48, dmg: 16, box: [-6, -36, 44, 32], tears: 22, lunge: 5.8, salto: 3.4, larga: 1 },
  anima: { hp: 30, w: 18, h: 40, sp: 1.1, see: 200, rng: 130, wind: 32, atk: 44, cd: 66, dmg: 15, tears: 20, fly: 1, alto: 44 },
  ardido: { hp: 22, w: 16, h: 40, sp: 1.9, see: 230, rng: 36, wind: 16, atk: 22, cd: 30, dmg: 13, box: [0, -44, 26, 42], tears: 18, lunge: 3, explota: 1 },
  hereje: { hp: 48, w: 20, h: 44, sp: .5, see: 240, rng: 220, wind: 44, atk: 26, cd: 78, dmg: 15, tears: 30, cast: 1, im: 'bola' },
  yegua: { hp: 110, w: 60, h: 54, sp: 1.2, see: 280, rng: 200, wind: 44, atk: 62, cd: 76, dmg: 24, box: [-24, -70, 80, 66], tears: 60, lunge: 6.4, larga: 1, poise: 70, embiste: 1 },
  demonio: { hp: 760, w: 44, h: 92, tears: 800, dmg: 24, boss: 'El Acreedor', poise: 1e9 },
  novia: { hp: 640, w: 40, h: 104, tears: 620, dmg: 22, boss: 'Inés, la Novia Ahogada', poise: 1e9 },
  cargador: { sk: 'costal', hp: 330, w: 34, h: 70, sp: .8, see: 400, rng: 78, wind: 40, atk: 34, cd: 34, dmg: 26, box: [0, -108, 104, 108], tears: 260, poise: 120, wave: 2, heavy: 1, scale: 1.3, boss: 'Lázaro, el Cargador de Lápidas' },
  madre: { hp: 437, w: 42, h: 96, tears: 420, dmg: 20, boss: 'Madre de los Siete Puñales', poise: 1e9 },
  campanero: { sk: 'camp', hp: 820, w: 40, h: 112, sp: 1, tears: 900, dmg: 26, boss: 'Froilán, el Campanero Sordo', poise: 1e9 }
};
class Foe extends Body {
  constructor(k, x, y) { const D = FO[k]; super(x, y, D.w, D.h); this.D = D; this.k = k; this.sk = D.sk || k; this.foe = true; this.hp = this.mhp = Math.round(D.hp * dif()[3] * (1 + (G.S.ronda || 0) * .4)); this.st = 'idle'; this.an = 'idle'; this.at = Math.random(); this.cd = 30; this.ps = 0; this.fl = 0; this.hx = x; this.hy = y; this.face = -1; this.awake = !D.boss; this.dan = Math.random() < .5 ? 'dead' : 'deadB'; if (D.rise) { this.st = 'bury'; } }
  set(s, t = 0) { this.st = s; this.t = t; this.did = false; }
  get stunned() { return this.st === 'stun' && !this.D.boss && !this.locked; }
  // la caja en la que recibe golpes cubre lo que se ve, cabeza incluida; la de chocar con el mundo sigue siendo menor
  get box() { const D = this.D; if (D.fly) return [this.x - 14, this.y - (D.alto || 26), 28, D.alto || 26]; const w = D.w + (D.boss ? 18 : 12), h = D.h + (D.boss ? 6 : 12); return [this.x - w / 2, this.y - h, w, h]; }
  damage(d, dir, kb, br) {
    if (this.st === 'bury' || this.nada) return;
    if (this.D.guard && dir === -this.face && ['idle', 'cubre', 'wind'].includes(this.st) && !br && !G.pl.rip && !['tajo', 'plunge', 'quejio'].includes(G.pl.st)) { this.hp = Math.max(1, this.hp - d * .12); this.fl = 3; G.spark(this.x + this.face * 10, this.y - 26, 9); Snd.fx('stone'); this.awake = true; if (this.st !== 'wind') { this.set('cubre'); this.gu = (this.gu || 0) + 1; } G.pl.vx = -G.pl.face * 1.8; return; } if (this.st === 'stun' && this.D.boss) d *= 1.5; this.hp -= d; this.fl = 6; this.ps += d; G.blood(this.x, this.y - this.h * .6, 9, dir, this.k === 'exhu' || this.k === 'quer' ? '#e8ddb8' : null);
    if (this.hp <= 0) { if (!this.D.boss && !this.D.fly && !this.spent && Math.random() < .3) { this.hp = 1; this.spent = true; this.set('stun'); return; } return this.kill(); }
    if (this.D.boss) return; this.awake = true; if (this.ps >= (this.D.poise || 1) && this.st !== 'stun' && !(this.st === 'atk' && !this.D.fly)) { this.ps = 0; this.set('hurt'); this.vx = dir * kb; if (this.D.fly) this.vy = -1.5; }
  }
  parried() { if (this.D.boss) { this.set('stun'); this.stT = 105; } else { this.vx = -this.face * 2; this.set('stun'); this.stT = 130; } }
  kill(exec) {
    this.hp = 0; this.locked = false; if (exec) this.dan = 'deadB'; this.set('dead'); this.vx *= .5; const D = this.D, n = Math.round(D.tears * (exec ? 1.5 : 1) * (has('diente') ? 1.4 : 1)); const o = Math.min(16, 3 + n / 12 | 0); for (let i = 0; i < o; i++) G.orbs.push({ x: this.x, y: this.y - this.h * .5, vx: (Math.random() - .5) * 5, vy: -Math.random() * 4 - 1, t: 0, v: n / o });
    if (D.explota) G.shots.push({ k: 'pilar', im: 'bomba', x: this.x, y: this.y, vx: 0, vy: 0, w: 44, h: 36, dmg: 16, t: 0, wait: 22, life: 26, un: 1 });
    if (D.boss) { G.bossDead(this); } G.S.kills++; (G.S.libro ||= {})[this.k] = (G.S.libro[this.k] || 0) + 1; if (has('ceniza')) G.pl.hp = Math.min(G.pl.mhp, G.pl.hp + 4);
  }
  sees() { const P = G.pl; return P.st !== 'dead' && Math.abs(P.x - this.x) < this.D.see && Math.abs(P.y - this.y) < (this.D.fly || this.D.cast ? 120 : 52); }
  attackHit(b, d, o = {}) { const l = Math.min(b[0], -8); b = [l, b[1], b[2] + b[0] - l, b[3]]; this.caja = { b: [this.face > 0 ? this.x + b[0] : this.x - b[0] - b[2], this.y + b[1], b[2], b[3]], t: G.t }; const X = this.face > 0 ? this.x + b[0] : this.x - b[0] - b[2]; if (!this.did && hitBB([X, this.y + b[1], b[2], b[3]], G.pl.box)) { if (G.pl.hit(d, this.x, { src: this, ...o })) this.did = true; } }
  update() {
    this.t++; if (this.fl) this.fl--; if (this.cd > 0) this.cd--; if (this.prisa > 0) { this.prisa--; if (this.cd > 0) this.cd--; if (this.t % 6 === 0) G.part(this.x + (Math.random() - .5) * this.w, this.y - this.h, 0, -.5, 20, '#e34a3a', 0); } const D = this.D, P = G.pl;
    if (this.st === 'dead') { this.an = AN[this.sk][this.dan] ? this.dan : 'dead'; this.at = Math.min(.99, this.t / (D.boss ? 90 : 34)); if (this.t % 2 && this.t > 20) G.part(this.x + (Math.random() - .5) * this.w * 1.6, this.y - Math.random() * this.h * .6, 0, -.6 - Math.random(), 40, Math.random() > .5 ? '#ee5b48' : '#cfc0c8', -.01); this.vx *= .85; this.vy += GR; this.move(); if (this.t > (D.boss ? 110 : 58)) this.gone = true; return; }
    if (this.locked) { this.an = 'stun'; this.at = 0; return; }
    if (this.k === 'madre') return this.madre(); if (this.k === 'campanero') return this.camp(); if (this.k === 'novia') return this.novia(); if (this.k === 'demonio') return this.acreedor();
    if (this.st === 'cubre') { this.an = 'cubre'; this.at = Math.min(.99, this.t / 14); this.vx *= .7; if (this.t > 14) { if (this.gu > 1) { this.gu = 0; this.face = Math.sign(P.x - this.x) || 1; this.set('wind', 14); } else this.set('idle'); } this.vy += GR; this.move(); return; }
    if (!this.awake) { this.an = 'idle'; this.at = this.t / 80 % 1; return; }
    const dx = P.x - this.x, ad = Math.abs(dx); let grav = D.fly ? 0 : 1;
    if (this.st === 'bury') { if (ad < 90 && Math.abs(P.y - this.y) < 60 && P.st !== 'dead') { this.set('rise'); Snd.fx('stone'); } return; }
    if (this.st === 'rise') { this.an = AN[this.sk].rise ? 'rise' : 'stun'; this.at = Math.min(.99, this.t / 34); if (this.t % 3 === 0) G.dust(this.x, this.y, 2); if (this.t > 34) this.set('idle'); return; }
    if (this.st === 'idle') {
      const s = this.sees(), was = this.face; if (s) this.face = Math.sign(dx) || 1; let go = 0; if (s && !this.seen && !D.boss) { this.seen = true; this.trn = [AN[this.sk].alert ? 'alert' : 'idle', 26, 0]; G.fxs.push({ k: 'tell', t: 0, x: this.x, y: this.y - this.h - 8 }); this.cd = Math.max(this.cd, 26); } if (!s && this.t > 200) this.seen = false;
      if (D.fly) { const tx = s ? P.x - this.face * 70 : this.hx + Math.sin(this.t / 60) * 40, ty = s ? P.y - 62 : this.hy; this.vx = lerp(this.vx, clamp((tx - this.x) * .03, -D.sp * 1.5, D.sp * 1.5), .06); this.vy = lerp(this.vy, clamp((ty - this.y) * .03, -1, 1) + Math.sin(this.t / 14) * .3, .08); }
      else if (s) { const want = D.cast ? (ad < 80 ? -1 : 0) : ad > D.rng * .75 ? 1 : 0; go = want * this.face; } else { if (this.t % 240 < 130) { this.face = (this.t / 240 | 0) % 2 ? 1 : -1; go = this.face * .5; } if (Math.abs(this.x + go * 8 - this.hx) > 60) go = 0; }
      if (!D.fly) { if (go && !this.sol(this.x + go * 14, this.y + 6) && G.tile(Math.floor((this.x + go * 14) / T), Math.floor((this.y + 6) / T)) !== 2) go = 0; this.vx = lerp(this.vx, go * D.sp * (this.prisa > 0 ? 1.4 : 1), .15); }
      this.an = Math.abs(this.vx) > .12 ? 'walk' : 'idle'; this.at = (this.at + (this.an === 'walk' ? .011 + Math.abs(this.vx) * .013 : .012)) % 1; if (D.fly) this.at = this.t / 26 % 1; if (this.face !== was && !this.trn) this.trn = [AN[this.sk].turn ? 'turn' : 'walk', AN[this.sk].turn ? 13 : 5, 0]; if (this.trn && !D.fly) { this.an = this.trn[0]; this.at = Math.min(.99, this.trn[2]++ / this.trn[1]); this.vx *= .6; if (this.trn[2] > this.trn[1]) { this.trn = null; this.at = 0; } }
      if (s && ad < D.rng && this.cd <= 0 && (D.boss || G.ents.filter(e => e.foe && e !== this && !e.D.boss && (e.st === 'wind' || e.st === 'atk')).length < 2)) { this.set('wind'); if (D.cast) Snd.fx('fire'); }
    } else if (this.st === 'wind') { this.an = 'wind'; this.at = Math.min(.99, this.t / (D.wind * .7)); this.vx *= .8; if (D.fly) this.vy *= .85; if (this.t === D.wind - 9) G.fxs.push({ k: 'tell', t: 0, x: this.x + this.face * 6, y: this.y - this.h - 4 }); if (this.t >= D.wind) { this.set('atk'); if (D.fly) { const a = Math.atan2(P.y - 18 - this.y, dx); this.vx = Math.cos(a) * 4.2; this.vy = Math.sin(a) * 4.2; } if (D.lunge) this.vx = this.face * D.lunge; if (D.salto) { this.vy = -D.salto; Snd.fx('ladra'); } if (!D.cast) Snd.fx(D.heavy ? 'heavy' : 'slash'); } }
    else if (this.st === 'atk') {
      const q = this.t / D.atk; this.an = 'atk'; this.at = Math.min(.99, q);
      if (D.cast) { if (this.t === 8) for (let i = -1; i < 2; i++) { const a = Math.atan2(P.y - 22 - (this.y - 40), dx) + i * .3; G.shots.push({ k: 'llama', im: D.im, x: this.x + this.face * 14, y: this.y - 40, vx: Math.cos(a) * 1.9, vy: Math.sin(a) * 1.9, w: 8, h: 8, dmg: D.dmg, t: 0, life: 150, brk: 1, own: this }); } }
      else if (D.beat) { if (this.t === 9) { Snd.fx('redoble'); G.shake = 3; G.rings.push({ x: this.x, y: this.y - 20, r: 6, max: 96, sp: 2.1, dmg: D.dmg }); for (const e of G.ents) if (e.foe && e !== this && e.hp > 0 && Math.abs(e.x - this.x) < 260) e.prisa = 300; } this.vx *= .8; }
      else if (D.fly) { this.attackHit([-10, -20, 22, 22], D.dmg); if (this.t > 24) { this.vy -= .12; this.vx *= .97; } if (this.hitX) this.t = 99; }
      else { if (q > .14 && q < (D.larga ? .7 : .5)) this.attackHit(D.box, D.dmg); this.vx *= D.embiste ? (this.t < 44 ? 1 : .9) : D.lunge ? .94 : .8; if (D.embiste) { this.at = this.t / 18 % 1; if (this.t % 6 === 0) { G.dust(this.x - this.face * 20, this.y, 4); G.shake = Math.max(G.shake, 1.5); } if (this.hitX && this.t < 50) { this.set('stun'); this.stT = 70; Snd.fx('slam'); G.shake = 8; } else if (this.vx && !this.sol(this.x + this.face * 34, this.y + 6)) this.vx = 0; } if (D.wave && this.t === Math.round(D.atk * .3)) { Snd.fx('slam'); G.shake = 8; const x = this.x + this.face * D.box[2] * .8; G.dust(x, this.y, 14); for (const s of D.wave > 1 ? [1, -1] : [this.face]) G.shots.push({ k: 'onda', x, y: this.y, vx: s * 2.8, vy: 0, w: 14, h: 16, dmg: D.dmg * .55, t: 0, life: 60, un: 1 }); } }
      if (this.t >= D.atk) { this.set('idle'); this.cd = D.cd + Math.random() * 24; }
    } else if (this.st === 'hurt') { this.an = 'hurt'; this.at = Math.min(.99, this.t / 18); this.vx *= .88; if (this.t > 18) { this.set('idle'); this.cd = Math.max(this.cd, 14); } }
    else if (this.st === 'stun') { this.an = 'stun'; this.at = this.t / 50 % 1; this.vx *= .85; if (D.fly) grav = this.g ? 0 : .5; if (this.t > (this.stT || 150)) { this.set('idle'); this.stT = 0; } }
    if (grav) this.vy = Math.min(8, this.vy + GR * grav); this.move();
    if (D.boss && this.hp < this.mhp * .5) this.cd -= .6;
  }
  pick(o) { const l = o.filter(k => k !== this.last); return this.last = l[Math.random() * l.length | 0]; }
  madre() {
    const P = G.pl, dx = P.x - this.x, t = this.t, p2 = this.hp < this.mhp * .5, R = G.room; this.an = 'idle'; this.at = t / 110 % 1; if (!this.awake) return;
    if (this.st === 'rugir') { this.an = 'rugir'; this.at = Math.min(.99, t / 80); if (t > 80) this.set('idle'); }
    else if (this.st === 'idle') { this.face = Math.sign(dx) || 1; this.vx = lerp(this.vx, Math.abs(dx) < 90 ? -this.face * .8 : Math.abs(dx) > 150 ? this.face * 1.1 : 0, .05); if (t > (p2 ? 44 : 70)) { this.vx = 0; this.set(this.pick(p2 ? ['dagas', 'barrido', 'lluvia', 'suelo', 'barrido'] : ['dagas', 'barrido', 'lluvia'])); if (this.st !== 'barrido') Snd.fx('bell2'); } }
    else if (this.st === 'dagas') { this.an = 'rezo'; const n = p2 ? 9 : 7; if (t === 24) for (let i = 0; i < n; i++) { const a = (200 + i * 140 / (n - 1)) * RAD; G.shots.push({ k: 'daga', x: this.x + Math.cos(a) * 62, y: this.y - 84 + Math.sin(a) * 50, vx: 0, vy: 0, w: 10, h: 10, dmg: 13, t: 0, wait: 26 + i * (p2 ? 8 : 11), life: 260, brk: 1, own: this }); } if (t > 125) this.set('idle'); }
    else if (this.st === 'barrido') { if (t < 34) { this.an = 'wind'; this.at = t / 34; this.face = Math.sign(dx) || 1; if (t === 24) G.fxs.push({ k: 'tell', t: 0, x: this.x, y: this.y - 122 }); } else { this.an = 'atk'; this.at = Math.min(.99, (t - 34) / 14); if (t === 34) { Snd.fx('heavy'); this.vx = this.face * 7; } this.vx *= .965; if (t < 62) { this.attackHit([-16, -104, 72, 104], 16); G.dust(this.x, this.y, 1); } if (t > 74) { if (p2 && !this.twice) { this.twice = true; this.set('barrido', 12); } else { this.twice = false; this.set('idle'); } } } }
    else if (this.st === 'lluvia') { this.an = 'rezo'; if (t >= 20 && t < 110 && t % (p2 ? 7 : 11) === 0) { const x = t % 3 === 0 ? P.x : 24 + Math.random() * (R.w * T - 48); G.shots.push({ k: 'lagrima', x, y: 20, vx: 0, vy: 0, w: 8, h: 14, dmg: 14, t: 0, wait: 34, life: 200, mark: 1, un: 1 }); } if (t > 130) this.set('idle'); }
    else if (this.st === 'suelo') { this.an = 'rezo'; if (t >= 24 && t % 6 === 0 && t < 90) { const s = Math.sign(dx) || 1; this.sx = t === 24 ? this.x : this.sx + s * 26; G.shots.push({ k: 'pilar', x: this.sx, y: this.y, vx: 0, vy: 0, w: 14, h: 44, dmg: 16, t: 0, wait: 22, life: 50, un: 1 }); } if (t > 115) this.set('idle'); }
    else if (this.st === 'stun') { this.an = 'stun'; this.vx = 0; if (t > this.stT) this.set('idle'); }
    this.vy = Math.min(6, this.vy + GR); this.move();
  }
  novia() {
    const P = G.pl, dx = P.x - this.x, ad = Math.abs(dx), t = this.t, p2 = this.hp < this.mhp * .5, W = G.room.w * T, agua = n => { for (let i = 0; i < n; i++) G.part(this.x + (Math.random() - .5) * 60, this.y - 2, (Math.random() - .5) * 3, -1 - Math.random() * 4.5, 40, i % 3 ? '#b4ead6' : '#ffffff', .18, 1 + (i & 1)); }; this.an = 'idle'; this.at = t / 110 % 1; if (!this.awake) return; if (!['hunde', 'sale'].includes(this.st)) { this.hund = 0; this.nada = false; }
    if (p2 && !this.rage && this.st === 'idle') { this.rage = true; this.set('rugir'); Snd.fx('scream'); G.shake = 10; }
    if (this.st === 'rugir') { this.an = 'rugir'; this.at = Math.min(.99, t / 84); if (t === 50) { G.shake = 9; agua(40); } if (t > 86) this.set('idle'); }
    else if (this.st === 'idle') { this.face = Math.sign(dx) || 1; this.vx = lerp(this.vx, ad > 120 ? this.face * 1.3 : ad < 60 ? -this.face * .7 : 0, .06); if (Math.abs(this.vx) > .4) { this.an = 'walk'; this.at = t / 60 % 1; } if (t > (p2 ? 40 : 62)) { this.vx = 0; this.set(this.pick(p2 ? ['ancla', 'lanza', 'canto', 'hunde', 'ancla'] : ad > 150 ? ['lanza', 'canto', 'hunde'] : ['ancla', 'ancla', 'lanza', 'hunde'])); if (this.st === 'canto') Snd.fx('scream'); } }
    else if (this.st === 'ancla') { const w = p2 ? 30 : 38; if (t < w) { this.an = 'wind'; this.at = Math.min(.99, t / w * 1.2); if (t < w - 12) this.face = Math.sign(dx) || 1; if (t === w - 9) G.fxs.push({ k: 'tell', t: 0, x: this.x, y: this.y - 136 }); } else { const q = t - w; this.an = 'atk'; this.at = Math.min(.99, q / 34); if (q === 0) { Snd.fx('heavy'); this.vx = this.face * 5; } this.vx *= .9; if (q === 6) G.fxs.push({ k: 'big', t: 0, own: this, f: this.face, dx: 26, dy: -46 }); if (q > 5 && q < 15) this.attackHit([-4, -120, 111, 118], 22); if (q === 13) { Snd.fx('slam'); G.shake = 8; agua(14); } if (q > 42) { if (p2 && !this.twice) { this.twice = true; this.face = Math.sign(dx) || 1; this.set('ancla', 10); } else { this.twice = false; this.set('idle'); } } } }
    else if (this.st === 'lanza') { this.an = 'lanza'; this.at = t < 26 ? t / 26 * .42 : Math.min(.95, .5 + (t - 26) / 90 * .45); if (t < 16) this.face = Math.sign(dx) || 1; if (t === 17) G.fxs.push({ k: 'tell', t: 0, x: this.x, y: this.y - 136 }); if (t === 27) { Snd.fx('heavy'); Snd.fx('cadena'); G.shots.push({ k: 'ancla', x: this.x + this.face * 40, y: this.y - 26, vx: this.face * 7.4, vy: 0, w: 26, h: 26, dmg: 19, t: 0, life: 120, own: this }); } if (t > 30 && !G.shots.some(s => s.k === 'ancla' && s.own === this)) this.set('idle', p2 ? 20 : 8); }
    else if (this.st === 'canto') { this.an = 'canto'; this.at = t / 60 % 1; const n = p2 ? 34 : 46; if (t > 20 && t < 150 && t % n === 24 % n) { const s = p2 ? ((t / n | 0) & 1 ? 1 : -1) : this.x > W / 2 ? 1 : -1; Snd.fx('agua'); G.shots.push({ k: 'ola', x: s > 0 ? 24 : W - 24, y: this.y, vx: s * (p2 ? 3 : 2.6), vy: 0, w: 16, h: 22, dmg: 15, t: 0, life: 260, un: 1 }); } if (t > (p2 ? 176 : 160)) this.set('idle'); }
    else if (this.st === 'hunde') { this.an = 'stun'; this.vx = 0; this.hund = Math.min(1, t / 26); if (t < 26 && t % 3 === 0) agua(3); if (t === 4) Snd.fx('agua'); this.nada = t > 14; if (t > 26 && t < 66) { this.x += clamp(P.x - this.x, -4.4, 4.4); if (t % 4 === 0) agua(2); } if (t > 88) { this.set('sale'); Snd.fx('agua'); Snd.fx('roar'); G.shake = 10; agua(50); this.face = Math.sign(P.x - this.x) || 1; if (Math.abs(P.x - this.x) < 34 && P.y > this.y - 70) P.hit(23, this.x, { un: 1 }); for (const s of [-1, 1]) for (let i = 1; i < (p2 ? 5 : 3); i++) G.shots.push({ k: 'pilar', sal: 1, x: this.x + s * (26 + i * 26), y: this.y, vx: 0, vy: 0, w: 14, h: 44, dmg: 15, t: 0, wait: 6 + i * 7, life: 50, un: 1 }); } }
    else if (this.st === 'sale') { this.an = 'rugir'; this.at = Math.min(.95, .5 + t / 80); this.nada = false; this.hund = Math.max(0, 1 - t / 9); if (t > 56) this.set('idle'); }
    else if (this.st === 'stun') { this.an = 'stun'; this.at = t / 50 % 1; this.vx = 0; if (t > this.stT) this.set('idle'); }
    this.vy = Math.min(6, this.vy + GR); this.move(); this.x = clamp(this.x, 40, W - 40);
  }
  // El Acreedor: flota, sopla fuego azul, llama rayos, lanza calaveras y se desploma desde arriba
  acreedor() {
    const P = G.pl, dx = P.x - this.x, ad = Math.abs(dx), t = this.t, p2 = this.hp < this.mhp * .5, W = G.room.w * T, base = 15 * T, tiro = o => G.shots.push({ vx: 0, vy: 0, t: 0, own: this, ...o }); this.an = 'idle'; this.at = t / 54 % 1; this.nada = false; if (!this.awake) { this.y = base + Math.sin(G.t * .05) * 3; return; }
    if (p2 && !this.rage && this.st === 'idle') { this.rage = true; this.set('rugir'); Snd.fx('roar'); Snd.fx('scream'); }
    const flota = (a = 0) => { this.y = lerp(this.y, base - a + Math.sin(G.t * .06) * 4 - 3, .12); };
    if (this.st === 'rugir') { flota(26); this.vx = 0; if (t % 10 === 0) G.shake = 7; if (t > 70) this.set('idle'); }
    else if (this.st === 'idle') { flota(); this.face = Math.sign(dx) || 1; this.vx = lerp(this.vx, ad > 130 ? this.face * 1.5 : ad < 70 ? -this.face * 1.1 : 0, .05); if (t > (p2 ? 38 : 60)) { this.vx = 0; this.set(this.pick(ad < 150 ? ['aliento', 'aliento', 'rayos', 'cae', p2 ? 'cobro' : 'calaveras'] : ['rayos', 'calaveras', 'calaveras', 'cae', ...(p2 ? ['cobro'] : [])])); } }
    else if (this.st === 'aliento') { flota(); const w = p2 ? 34 : 44; if (t < w) { this.an = 'prepara'; this.at = Math.min(.99, t / w); if (t < w - 12) this.face = Math.sign(dx) || 1; if (t === w - 9) G.fxs.push({ k: 'tell', t: 0, x: this.x, y: this.y - 120 }); } else if (t < w + 44) { this.an = 'sopla'; this.at = (t - w) / 16 % 1; if (t === w) { Snd.fx('fire'); Snd.fx('roar'); } if (t % 14 === 0) this.did = false; this.vx = this.face * .7; if (t > w + 4) this.attackHit([24, -58, 104, 58], 17, { un: 1 }); } else { this.vx = 0; this.an = 'acaba'; this.at = 0; if (t > w + 78) this.set('idle'); } }
    else if (this.st === 'rayos') { flota(30); const n = p2 ? 7 : 5; if (t >= 20 && (t - 20) % 13 === 0 && (t - 20) / 13 < n) { const i = (t - 20) / 13, x = i % 2 ? 30 + Math.random() * (W - 60) : P.x + P.vx * 14; tiro({ k: 'pilar', im: 'rayo', rayo: 1, x: clamp(x, 24, W - 24), y: base, w: 18, h: 120, dmg: 18, wait: 34, life: 30, un: 1 }); } if (t > 30 + n * 13 + 46) this.set('idle'); }
    else if (this.st === 'calaveras') { flota(18); this.face = Math.sign(dx) || 1; const n = p2 ? 4 : 3; if (t >= 26 && (t - 26) % 24 === 0 && (t - 26) / 24 < n) { const a = Math.atan2(P.y - 24 - (this.y - 90), dx); Snd.fx('fire'); tiro({ k: 'llama', im: 'calavera', esc: .5, x: this.x + this.face * 26, y: this.y - 90, vx: Math.cos(a) * 3, vy: Math.sin(a) * 3, w: 22, h: 22, dmg: 16, life: 170, brk: 1 }); } if (t > 60 + n * 24) this.set('idle', p2 ? 10 : 0); }
    else if (this.st === 'cae') { if (t < 34) { this.y -= t * .35; this.nada = t > 20; } else if (t < 74) { this.nada = true; this.x += clamp(P.x - this.x, -5, 5); this.y = -20; } else if (t < 88) { this.nada = true; } else if (!this.suelo) { this.nada = false; this.y += 13; if (this.y >= base) { this.y = base; this.suelo = t; Snd.fx('slam'); G.shake = 13; G.dust(this.x, base, 24); if (Math.abs(P.x - this.x) < 46 && P.y > base - 60) P.hit(26, this.x, { un: 1 }); for (const s of [-1, 1]) for (let i = 1; i < (p2 ? 5 : 4); i++) tiro({ k: 'pilar', im: 'bomba', x: this.x + s * (20 + i * 38), y: base, w: 38, h: 36, dmg: 16, wait: i * 9, life: 26, un: 1 }); } } else { this.an = 'stun'; if (t > this.suelo + 48) { this.suelo = 0; this.set('idle'); } } if (t > 40 && t < 88) { this.marca = 1; } else this.marca = 0; }
    else if (this.st === 'cobro') { flota(24); if (t === 24) { Snd.fx('bell2'); for (const s of [-1, 1]) if (G.ents.filter(e => e.k === 'huesudo' && e.hp > 0).length < 2) { const e = new Foe('huesudo', clamp(P.x + s * 80, 30, W - 30), base); e.D = { ...e.D, tears: 0 }; e.set('rise'); G.ents.push(e); } } if (t > 60) this.set('idle'); }
    else if (this.st === 'stun') { flota(); this.an = 'stun'; this.vx = 0; if (t > this.stT) this.set('idle'); }
    this.x = clamp(this.x + this.vx, 44, W - 44); this.g = true;
  }
  camp() {
    const P = G.pl, dx = P.x - this.x, ad = Math.abs(dx), t = this.t, p2 = this.hp < this.mhp * .55, sp = p2 ? .78 : 1; this.an = 'idle'; this.at = t / 90 % 1; if (!this.awake) return;
    if (p2 && !this.rage) { this.rage = true; this.set('rugir'); Snd.fx('roar'); Snd.fx('bell'); G.shake = 14; }
    if (this.st === 'rugir') { this.an = 'rugir'; this.at = Math.min(.99, t / 84); this.vx = 0; if (t === 46) { G.shake = 12; if (this.rage) G.rings.push({ x: this.x, y: this.y - 128, r: 10, max: 420, sp: 2.6, dmg: 14 }); } if (t > 86) this.set('idle'); this.vy += GR; this.move(); return; }
    const slam = (d) => { Snd.fx('slam'); G.shake = 13; const x = this.x + this.face * d; G.dust(x, this.y, 22); for (const s of [1, -1]) G.shots.push({ k: 'onda', x, y: this.y, vx: s * 3.3, vy: 0, w: 16, h: 18, dmg: 15, t: 0, life: 90, un: 1 }); };
    if (this.st === 'idle') { this.face = Math.sign(dx) || 1; this.vx = ad > 80 ? this.face * 1.1 : 0; if (this.vx) { this.an = 'walk'; this.at = t / 46 % 1; if (t % 23 === 0) { G.shake = 3; Snd.fx('land'); } } if (t > 50 * sp) { this.vx = 0; this.set(ad < 115 ? this.pick(['mazazo', 'barrida', 'barrida', 'salto', 'toque']) : this.pick(['salto', 'toque', 'mazazo', p2 ? 'lluvia' : 'salto'])); if (this.st === 'toque') Snd.fx('bell'); } }
    else if (this.st === 'mazazo') { const w = 44 * sp | 0; if (t < w) { this.an = 'wind'; this.at = Math.min(.99, t / w * 1.3); if (t === w - 9) G.fxs.push({ k: 'tell', t: 0, x: this.x, y: this.y - 150 }); if (t < w - 12) this.face = Math.sign(dx) || 1; } else { this.an = 'atk'; this.at = Math.min(.99, (t - w) / 44); const q = t - w; if (q === 0) Snd.fx('heavy'); if (q > 7 && q < 17) this.attackHit([0, -150, 158, 150], 28); if (q === 13) slam(105); if (q > 50) this.set('idle'); } }
    else if (this.st === 'barrida') { const w = 30 * sp | 0; if (t < w) { this.an = 'wind2'; this.at = Math.min(.99, t / w * 1.2); if (t === w - 9) G.fxs.push({ k: 'tell', t: 0, x: this.x, y: this.y - 150 }); } else { this.an = 'atk2'; const q = t - w; this.at = Math.min(.99, q / 38); if (q === 6) { Snd.fx('heavy'); G.fxs.push({ k: 'big', t: 0, own: this, f: this.face, dx: 20, dy: -50 }); } if (q < 12) this.vx = this.face * 2.4; else this.vx *= .8; if (q > 8 && q < 18) this.attackHit([0, -100, 160, 96], 24); if (q > 44) this.set('idle'); } }
    else if (this.st === 'salto') { if (t < 26) { this.an = 'wind'; this.at = t / 26; } else if (t === 26) { this.vy = -9.6; this.vx = clamp(dx / 52, -4.6, 4.6); Snd.fx('roar'); this.an = 'leap'; } else if (!this.land) { this.an = 'leap'; this.at = 0; if (this.g && t > 30) { this.land = t; this.vx = 0; slam(0); if (Math.abs(P.x - this.x) < 54 && P.g) P.hit(24, this.x, { un: 1 }); } } else { this.an = 'atk'; this.at = .6; if (t > this.land + 34) { this.land = 0; this.set('idle'); } } }
    else if (this.st === 'toque') { this.an = 'toll'; this.at = t / 40 % 1; if (t % 38 === 20 && t < (p2 ? 140 : 100)) { Snd.fx('bell'); G.shake = 6; G.rings.push({ x: this.x, y: this.y - 128, r: 10, max: 420, sp: 2.9, dmg: 14 }); } if (t > (p2 ? 160 : 122)) this.set('idle'); }
    else if (this.st === 'lluvia') { this.an = 'toll'; this.at = t / 40 % 1; if (t % 10 === 0 && t < 100) { const x = t % 30 === 0 ? P.x : 24 + Math.random() * (G.room.w * T - 48); G.shots.push({ k: 'bronce', x, y: 0, vx: 0, vy: 0, w: 16, h: 16, dmg: 17, t: 0, wait: 38, life: 200, mark: 1, un: 1 }); } if (t > 126) this.set('idle'); }
    else if (this.st === 'stun') { this.an = 'hurt'; this.at = .3 + sn(t / 50) * .08; this.vx = 0; if (t > this.stT) this.set('idle'); }
    this.vy += GR; this.move();
  }
  draw(g) {
    if (this.marca) { g.fillStyle = (G.t >> 2) & 1 ? '#e34a3a' : '#8d1526'; g.fillRect(this.x - 40, 15 * T - 2, 80, 2); g.globalAlpha = .13; g.fillRect(this.x - 30, 0, 60, 15 * T); g.globalAlpha = 1; }
    if (this.hund > 0) { if (this.hund >= 1) { g.fillStyle = (G.t >> 2) & 1 ? '#f2fff6' : '#63bdb0'; const r = 20 + Math.sin(G.t * .3) * 5; g.fillRect(this.x - r, this.y - 2, r * 2, 2); g.fillRect(this.x - r * .6, this.y + 3, r * 1.2, 1); return; } g.save(); g.beginPath(); g.rect(this.x - 170, this.y - 220, 340, 221); g.clip(); const h = this.hund; this.hund = 0; g.translate(0, h * 140); this.draw(g); this.hund = h; g.restore(); return; }
    if (this.st === 'bury') { if (SK[this.sk].hoja) return; drawSprite(g, 'exhu', 'stun', 0, this.x, this.y + 26, this.face); return; }
    const D = this.D, a = this.st === 'dead' ? clamp(1.6 - this.t / (D.boss ? 75 : 40), 0, 1) : 1, y = this.y + 1 + (this.st === 'rise' && !SK[this.sk].hoja ? Math.max(0, 26 - this.t) : 0), ex = this.k === 'campanero' && this.rage ? { crack: 1 } : null, ti = this.fl > 2 ? '#fff2dc' : null, bl = !ex && this.k !== 'campanero' ? blended(this, this.sk, this.an, this.at, 4) : null, fr = bl || frame(this.sk, this.an, this.at, ex), sx = this.st === 'wind' && this.t > D.wind - 9 ? (this.t & 1) : 0;
    if (D.scale) { g.save(); g.translate(Math.round(this.x), Math.round(y)); g.scale(D.scale, D.scale); drawFrame(g, fr, 0, 0, this.face, ti, a); g.restore(); } else drawFrame(g, fr, this.x + sx, y, this.face, ti, a);
    if (this.stunned && (this.t >> 3) & 1) { g.fillStyle = '#ee5b48'; g.fillRect(this.x - 1 | 0, this.y - this.h - 14 | 0, 3, 7); g.fillRect(this.x - 3 | 0, this.y - this.h - 12 | 0, 7, 2); }
  }
}
// ───── Proyectiles
const shotArt = {}; const shotSprite = k => shotArt[k] ||= (() => {
  const P = new Px(48, 72); if (k === 'daga') { P.poly([[10, 24], [30, 21], [40, 24], [30, 27]], C.steel); P.rect(10, 18, 3, 13, C.gold); P.rect(3, 23, 8, 3, C.red); } if (k === 'llama') { P.ell(24, 24, 6, 6, C.flame, (u, v) => 1 - Math.hypot(u, v) * .9); P.ell(24, 23, 3, 3, C.white); }
  if (k === 'lagrima') { P.poly([[24, 8], [30, 24], [24, 32], [18, 24]], C.red); P.ell(24, 25, 6, 7, C.red); P.set(22, 23, C.white); } if (k === 'bronce') { P.zr = Z.torre.tile; PR.campana(P, 24, 44, [], .9); } if (k === 'pilar') { P.poly([[17, 72], [24, 26], [31, 72]], C.steel); P.poly([[24, 72], [33, 44], [37, 72]], C.steel); P.poly([[10, 72], [14, 48], [22, 72]], C.steel); P.line(24, 32, 24, 70, C.blood); }
  if (k === 'ancla') { const O = [24, 24]; P.lim([4, 24], [36, 24], [[0, 2, 2], [1, 2.4, 2.4]], C.rust); const a = quad([26, 8], [46, 24], [26, 40], 12); for (let i = 0; i < 12; i++) P.lim(a[i], a[i + 1], [[0, 2.6, 2.6], [1, 2.6, 2.6]], C.rust); P.poly([[30, 4], [22, 4], [22, 13]], C.steel); P.poly([[30, 44], [22, 44], [22, 35]], C.steel); P.lim([10, 17], [10, 31], [[0, 1.6, 1.6], [1, 1.6, 1.6]], C.rust); }
  if (k === 'ola') { P.poly(smooth([[6, 72], [12, 56], [22, 44], [34, 42], [40, 50], [33, 50], [31, 58], [36, 66], [42, 72]]), C.agua, (u, v) => .95 - v * .7 + Math.sin(u * 14 + v * 9) * .16); for (let i = 0; i < 9; i++) P.ell(18 + i * 2.6, 45 - Math.sin(i / 8 * 3) * 4 + hash(i) * 3, 1.6, 1.4, C.white); }
  if (k === 'sal') for (const [x, a, l] of [[24, 180, 46], [18, 200, 30], [31, 162, 34], [13, 214, 18], [36, 148, 20]]) cristal(P, [x, 72], a, l);
  if (k === 'onda') P.poly([[10, 71], [16, 54], [20, 62], [26, 46], [30, 60], [37, 56], [40, 71]], C.wax); if (k === 'saeta') { P.poly([[0, 24], ...quad([0, 24], [22, 8], [46, 24]), ...quad([46, 24], [22, 40], [0, 24])], C.red); P.poly([[8, 24], [30, 18], [46, 24], [30, 30]], C.white); }
  if (k !== 'llama' && k !== 'saeta') P.outline(C.ink); return P.canvas();
})();
function updShots() {
  const P = G.pl; for (const s of G.shots) {
    s.t++; if (s.wait > 0) { s.wait--; if (s.k === 'daga') { s.a = Math.atan2(P.y - 22 - s.y, P.x - s.x); if (!s.wait) { s.vx = Math.cos(s.a) * 4.4; s.vy = Math.sin(s.a) * 4.4; Snd.fx('slash'); } } if (!s.wait && s.k === 'pilar') { s.t = 0; Snd.fx(s.im === 'rayo' ? 'trueno' : s.im ? 'estalla' : 'stone'); G.dust(s.x, s.y, 5); } continue; }
    if (s.k === 'ancla') { const o = s.own; if (s.t > 30 || s.vu) { s.vu = 1; const d = Math.hypot(o.x - s.x, o.y - 60 - s.y) || 1; s.vx = (o.x - s.x) / d * 7; s.vy = (o.y - 60 - s.y) / d * 7; if (d < 34 || o.hp <= 0) s.dead = true; } }
    if (s.k === 'ola' && s.t % 3 === 0) G.part(s.x, s.y - 20, -s.vx * .3, -.6, 22, '#b4ead6', .08);
    if (s.mark) s.vy = Math.min(7, s.vy + .3); s.x += s.vx; s.y += s.vy; if (s.k === 'llama') { const a = Math.atan2(P.y - 22 - s.y, P.x - s.x); if (s.t < 60) { s.vx = lerp(s.vx, Math.cos(a) * 2, .02); s.vy = lerp(s.vy, Math.sin(a) * 2, .02); } if (s.t % 4 === 0) G.part(s.x, s.y, 0, -.3, 18, '#ffb545', 0); }
    if (s.k === 'saeta' && s.t % 2) G.part(s.x - s.vx * 2, s.y + (Math.random() - .5) * 14, 0, 0, 20, '#ee5b48', 0);
    const b = [s.x - s.w / 2, s.k === 'pilar' || s.k === 'onda' || s.k === 'ola' ? s.y - s.h : s.y - s.h / 2, s.w, s.h];
    if (s.fr) { for (const e of G.ents) if (e.foe && e.hp > 0 && !s.hits.has(e) && !e.nada && hitBB(b, e.box)) { s.hits.add(e); e.damage(s.dmg, Math.sign(s.vx), 2.6, 1); Snd.fx('hit'); G.stop = 3; } }
    else if (!(s.k === 'pilar' && s.t > 18) && hitBB(b, P.box)) { const r = P.hit(s.dmg, s.x - s.vx * 4, { un: s.un }); if (r === 'parry' && s.own) { s.fr = 1; s.hits = new Set(); s.k = 'saeta'; s.w = 30; s.h = 16; s.dmg = P.dmg * 1.7; const a = Math.atan2(s.own.y - s.own.h / 2 - s.y, s.own.x - s.x); s.vx = Math.cos(a) * 7; s.vy = Math.sin(a) * 7; s.t = 0; } else if (r && !['onda', 'pilar', 'ola', 'ancla'].includes(s.k)) s.dead = true; }
    const tx = Math.floor(s.x / T), ty = Math.floor(s.y / T); if (s.k === 'ancla') { if (G.sol(tx, ty) && !s.vu) { s.vu = 1; Snd.fx('stone'); G.spark(s.x, s.y, 10); } } else if (s.k !== 'pilar' && (s.k === 'onda' || s.k === 'ola' ? G.sol(tx, ty - 1) || !(G.sol(tx, ty) || G.tile(tx, ty) === 2) : G.sol(tx, ty))) { s.dead = true; if (s.k === 'bronce') { Snd.fx('bell2'); G.shake = 5; } if (s.k !== 'onda' && s.k !== 'ola') G.spark(s.x, s.y - 4, 7); }
    if (s.t > s.life) s.dead = true;
  } G.shots = G.shots.filter(s => !s.dead);
  for (const r of G.rings) { r.r += r.sp; if (r.dmg) { const d = Math.hypot(P.x - r.x, P.y - 20 - r.y); if (Math.abs(d - r.r) < 9) P.hit(r.dmg, r.x, { un: 1 }); } } G.rings = G.rings.filter(r => r.r < r.max);
}
function drawShots(g) {
  for (const s of G.shots) { if (s.im && !(s.wait > 0)) { const H = PIEZAS[s.im], q = s.k === 'pilar' ? Math.min(H.n - 1, s.t / s.life * H.n | 0) : (s.t >> 2) % H.n, e = pieza(H, q), k = s.esc || 1; g.save(); g.translate(Math.round(s.x), Math.round(s.y)); if (s.vx < 0) g.scale(-1, 1); g.drawImage(e.c, -e.ox * k, -e.oy * k, e.w * k, e.h * k); g.restore(); continue; }
    if (s.rayo) { g.globalAlpha = .1 + .12 * (1 - s.wait / 34); g.fillStyle = '#9cf0ff'; g.fillRect(Math.round(s.x) - 8, 0, 16, s.y); g.globalAlpha = 1; }
    const c = shotSprite(s.sal ? 'sal' : s.k === 'pilar' ? 'pilar' : s.k), x = Math.round(s.x), y = Math.round(s.y);
    if (s.mark && s.wait) { const fy = G.floor(s.x); g.fillStyle = (s.wait >> 2) & 1 ? '#ee5b48' : '#8d1526'; g.fillRect(x - 8, fy - 2, 16, 2); g.globalAlpha = .18; g.fillRect(x - 5, 0, 10, fy); g.globalAlpha = 1; continue; }
    if (s.k === 'pilar') { if (s.wait) { g.fillStyle = '#ee5b48'; g.fillRect(x - 9, y - 2, 18, 2); } else { const h = Math.min(1, s.t / 4) * (s.t > 22 ? Math.max(0, 1 - (s.t - 22) / 14) : 1); g.drawImage(c, 0, 0, 48, 72 * h | 0, x - 24, y - 72 * h | 0, 48, 72 * h | 0); } continue; }
    if (s.k === 'ola') { g.save(); g.translate(x, y + 1); if (s.vx < 0) g.scale(-1, 1); g.drawImage(c, -24, -72 + (s.t & 8 ? 0 : 2)); g.restore(); continue; }
    if (s.k === 'ancla') { const o = s.own, X = o.x + o.face * 30, Y = o.y - 62, d = Math.hypot(X - x, Y - y), a = Math.atan2(y - Y, x - X); for (let i = 0; i < d; i += 6) { g.fillStyle = i % 12 ? '#51445d' : '#b8a8b8'; g.fillRect(X + Math.cos(a) * i - 2 | 0, Y + Math.sin(a) * i - 1 + Math.sin(i / d * Math.PI) * 9 | 0, 4, 3); } g.save(); g.translate(x, y); g.rotate(a); g.drawImage(c, -24, -24); g.restore(); continue; }
    if (s.k === 'onda') { g.drawImage(c, x - 24, y - 72 + (s.t & 4 ? 0 : 5)); continue; }
    if (['lagrima', 'bronce'].includes(s.k)) { g.drawImage(c, x - 24, y - 24); continue; }
    g.save(); g.translate(x, y); g.rotate(s.k === 'daga' && s.wait ? s.a || 0 : Math.atan2(s.vy, s.vx)); if (s.k === 'daga' && s.wait > 0) g.globalAlpha = Math.min(1, s.t / 14); g.drawImage(c, -24, -24); g.restore(); }
  for (const r of G.rings) { g.strokeStyle = r.fr ? '#fff2dc' : '#fbe292'; g.globalAlpha = clamp(1.3 - r.r / r.max, 0, 1); g.lineWidth = 3; g.beginPath(); g.arc(r.x, r.y, r.r, 0, TAU); g.stroke(); g.strokeStyle = '#c92b32'; g.lineWidth = 1; g.beginPath(); g.arc(r.x, r.y, Math.max(0, r.r - 5), 0, TAU); g.stroke(); g.globalAlpha = 1; }
}
