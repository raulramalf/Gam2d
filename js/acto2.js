// Segundo acto y clases: jefes de la soga, voces, cartas, tajos cargados y plegarias de cada voto.
Object.assign(FO, {
  hidalgo: { hp: 640, w: 34, h: 100, ia: 'hidalgo', tears: 700, dmg: 22, boss: 'Don Álvaro, el Hidalgo de los Dos Aceros', poise: 1e9, scale: 1.25 },
  zarza: { hp: 520, w: 62, h: 84, ia: 'zarza', tears: 520, dmg: 20, boss: 'La Zarza que Oye', poise: 1e9, scale: 1.25 },
  encina: { hp: 980, w: 66, h: 128, ia: 'encina', tears: 1500, dmg: 24, boss: 'La Encina de los Ahorcados', poise: 1e9 }
});
FO.madre.ia = 'madre'; FO.novia.ia = 'novia'; FO.campanero.ia = 'camp'; FO.demonio.ia = 'acreedor';
const JEFES = ['madre', 'cargador', 'novia', 'demonio', 'campanero', 'hidalgo', 'zarza', 'encina'];
Object.assign(CU, { soga: ['Hebra de soga', 'Con menos de un tercio de vida, hieres un 35 % más.'], savia: ['Gota de savia', 'Recuperas vida muy despacio mientras no te hieran.'] });

// ───── Lo que dicen los jefes antes y después
const VOCES = {
  madre: [['Siete vecinas me dieron siete penas para que se las guardara. Nadie ha vuelto a por la suya.', 'Trae las manos, hija. Aún me cabe otra.'], ['Ya no pesan. ¿Quién va a llevarlas ahora?', 'Ten mi tacón. Era de bailar, antes de ser de luto.']],
  cargador: [['Una losa por cada uno. Las cincuenta. Las doce últimas no tienen nombre.', 'Aparta, que me tiemblan las piernas.'], ['Doce losas en blanco... Pregunta en el arrabal quién las encargó.', 'Pagaron antes de que hubiera muertos.']],
  novia: [['¿Eres él? Llegas tarde. Llevo el vestido puesto desde el martes.', 'Baja, que el agua está buena.'], ['No llegó tarde. No lo dejaron llegar.', 'Llévate el anillo. Si lo encuentras, dile que esperé.']],
  demonio: [['Por fin. Compré tu llanto a buen precio, y con intereses.', 'Me lo vendió algo que firma con ramas.'], ['Rómpelo, rómpelo. El recibo no vale nada.', 'La deuda no es conmigo. Yo solo cobro.']],
  campanero: [['No te oigo. Me los arranqué para no oírte.', 'Trece nombres tenía que tocar aquel martes. El primero era el de mi hijo.'], ['¿Ves la soga? Está cortada. No la corté yo.', 'Se la llevaron ellos. Con ella los colgaron. Síguela, plañidera. Abajo sigue tirante.']],
  hidalgo: [['Doce jornaleros y el hijo del campanero. Robaron sal. Mi sal.', 'Los colgué con la soga de la campana para que nadie tocara a muerto por ellos. ¿Y tú vienes a llorarlos?'], ['Doce... trece. Los conté cada noche. Siempre salía uno de más.', 'El que falta soy yo. La encina no olvida a quien le dio de comer.']],
  zarza: [['...martes... martes... martes...', 'Las zarzas repiten lo último que oyeron: trece voces pidiendo un poco de agua.'], ['...agua...', 'La zarza calla. Detrás, el camino huele a savia y a cáñamo.']],
  encina: [['Me dieron trece y les cogí cariño. Luego quise más.', 'Fui yo quien te pagó, pequeña. Un pueblo que no puede irse da fruto todo el año. Solo necesitaba a alguien que lo regara.', 'Llora. Llora para mí.'], ['Suéltalos tú, entonces. Yo no sé soltar.', 'La soga queda en tus manos. Al otro lado, muy arriba, está la campana.']]
};
VOCES.hidalgo.doncella = ['Tú. Fregabas los suelos de esta casa. Te colgué el delantal en la puerta el día que preguntaste por ellos.', ...VOCES.hidalgo[0]];

// ───── Cartas repartidas por Salmuera
const CARTAS = [
  ['Aviso clavado en el camino', 'Se hace saber que la sal de estas salinas es de la casa de los Álvarez, también la que se queda en las manos. Quien se la lleve a casa responderá con el cuello.'],
  ['Cuenta de la taberna', 'Doce vinos el lunes por la noche. No los pagaron. Dijeron que el martes cobraban. Al hijo del campanero le invitaron ellos: se casaba.'],
  ['Papel de Froilán', 'Han subido cuatro hombres a la torre y se han llevado la soga. Dicen que es para un pozo. Yo les he creído. Les he ayudado a bajarla.'],
  ['Nota de Lázaro', 'Me han encargado trece losas sin decir para quién. He preguntado los nombres y me han pagado el doble por no preguntar.'],
  ['Carta de Inés, sin abrir', 'No te preocupes si llegas tarde. El cura es paciente y yo más. Trae las manos limpias de sal, que mi madre se fija.'],
  ['Hoja del libro de la sal', 'Martes. Faltan nueve puñados. Trece hombres. No me sale la división, así que los trece.'],
  ['Cantar escrito en una pared', 'A la encina van a dar, / trece mozos sin cenar. / La encina los quiere bien, / que no los deja bajar.'],
  ['Diario de una hermana', 'Esta noche hemos oído a la encina desde el claustro. No es el viento. Mastica. La superiora manda tapiar las ventanas, y luego las puertas.'],
  ['Lápida a medio grabar', 'Aquí no yace nadie. Quien lo encargó no volvió para decir el nombre.'],
  ['Lista de la criada', 'Fregar el patio antes de que amanezca. Quemar trece pares de zapatos. No preguntar. He preguntado.'],
  ['Confesión sin firma', 'No era por la sal. Era porque se reían. Volvían de trabajar y se reían, y yo tenía dos espadas y ninguna gracia.'],
  ['Trozo de corteza', 'Alguien ha arañado trece nombres. El último está borrado y vuelto a escribir muchas veces, con letra de niña.'],
  ['Carta para ti', 'Señora plañidera: le pagamos por adelantado. Venga pronto. Llore por todos, que aquí no se va nadie. Firmado: el árbol.'],
  ['Papel de la niña de la sal', 'Mi padre era el cuarto por la izquierda. Fui a llevarle agua y la encina me dio la mano. Desde entonces no crezco.']
];

// ───── Orígenes, contados al empezar
VOTOS.dolida.o = 'Tu madre lloraba por oficio, y la suya también. Tú heredaste la espada, el velo y la deuda.';
VOTOS.penitente.o = 'Lloraste a quien no debías y te pusieron hierro encima. No te lo has quitado desde entonces.';
VOTOS.saetera.o = 'Bajó del monte al notar que las campanas ya no contestaban. No trajo armas, solo frío en las manos.';
VOTOS.tornera.o = 'Segaba para los Álvarez. Aquel lunes se fue a casa sin beber con los demás. Nunca se lo ha perdonado.';
VOTOS.doncella.o = 'Servías en casa de los Álvarez. Preguntaste por trece pares de zapatos, y a la mañana siguiente ya no servías. Te llevaste los cuchillos.';
VOTOS.lancero.o = 'Guardaba el camino de la encina. Vio pasar a trece hombres atados y saludó. Ahora vuelve con la pica.';
const ACTO1 = ['En Salmuera, la campana llamaba a los muertos por su nombre y los dejaba marchar.', 'Un martes dejó de sonar. Los que murieron aquella noche se levantaron por la mañana y barrieron su puerta.', 'Desde entonces no se ha ido nadie. La sal sube por las paredes y los vecinos ya no caben en su propia calle.', 'Alguien ha mandado buscar a la última plañidera. La carta venía sin nombre, y el dinero, manchado de savia.'];
const ACTO2 = ['Segundo acto: La soga', 'La campana está muda porque no tiene de dónde tirar. La soga cae por el hueco de la torre, cruza el tejado y sigue cuesta abajo.', 'Bajas agarrada a ella. Al otro lado del pueblo es siempre de noche, y hay luz en las ventanas de los Álvarez.', 'La soga sigue tirante. Algo, al final, la sujeta.'];

// ───── Tajo cargado y plegaria de cada clase
Object.assign(Player.prototype, {
  fr(o) { G.shots.push({ fr: 1, t: 0, vx: this.face * .01, vy: 0, hits: new Set(), life: 40, y: this.y, ...o, dmg: o.dmg * 12 * (1 + G.S.up.filo * .22) }); },
  adelante(w, h, atras = 14) { return [this.face > 0 ? this.x - atras : this.x - w + atras, this.y - h, w, h]; },
  rasgo(k, f = this.face, dx = 8, dy = -26) { G.fxs.push({ k, t: 0, own: this, f, dx, dy }); },
  cargado(V, dir) {
    const t = this.t, f = this.face, tz = n => { if (has('tizon') && t === n) this.fr({ k: 'pilar', im: 'bomba', x: this.x + f * 62, w: 40, h: 34, dmg: 1.4, life: 26 }); }; let N = 38;
    if (V.carga === 'baile') { // gira sin parar y hiere a los dos lados
      N = 56; this.an = 'tajo'; this.at = t / 14 % 1; this.vx = lerp(this.vx, dir * 2.4, .2); if (t % 10 === 2) { this.hits = new Set(); Snd.fx('slash'); this.rasgo('a', 1, 14); this.rasgo('a', -1, 14); } if (t < 52) this.strike([this.x - 48, this.y - 58, 96, 58], this.dmg * .8, 1.2); if (t % 4 === 0) G.part(this.x + (Math.random() - .5) * 60, this.y - 20 - Math.random() * 30, dir, .4, 40, i_(t) ? '#e34a3a' : '#fff2dc', .02);
    } else if (V.carga === 'embiste') { // corre con la pica por delante y atraviesa
      N = 40; this.an = 'tajo'; this.at = t < 5 ? 0 : t < 28 ? .5 : .9; if (t === 5) { Snd.fx('heavy'); this.rasgo('thrust', f, 34, -24); } if (t > 4 && t < 27) { this.vx = f * 6.6; this.inv = Math.max(this.inv, 3); this.strike(this.adelante(74, 42), this.dmg * 2.7, 5); if (t % 2 === 0) G.fxs.push({ k: 'ghost', an: 'tajo', t: 0, x: this.x, y: this.y, f, at: .5 }); G.dust(this.x - f * 14, this.y, 1); if (this.hitX) { this.t = 28; G.shake = 6; Snd.fx('stone'); } } else this.vx *= .7; tz(24);
    } else if (V.carga === 'siega') { // cuatro cortes seguidos que avanzan
      N = 46; this.an = ['atk1', 'atk2'][(t / 11 | 0) % 2]; this.at = Math.min(.8, .3 + t % 11 / 11 * .5); this.vx = f * (t < 42 ? 2.1 : .5); if (t % 11 === 1 && t < 40) { this.hits = new Set(); Snd.fx('slash'); } if (t < 44) this.strike(this.adelante(80, 58), this.dmg * 1.15, 1); tz(34);
    } else if (V.carga === 'palma') { // tres llamaradas que se alejan
      N = 36; this.an = 'tajo'; this.at = Math.min(.99, t / N); this.vx = t < 9 ? f * 3 : this.vx * .7; if (t === 6) { Snd.fx('heavy'); Snd.fx('fire'); } if (t > 5 && t < 16) this.strike(this.adelante(62, 60), this.dmg * 2, 5); if (t === 9) for (let i = 0; i < 3; i++) this.fr({ k: 'pilar', im: 'bomba', x: this.x + f * (48 + i * 40), w: 40, h: 40, dmg: 1.2, wait: 1 + i * 7, life: 26 });
    } else if (V.carga === 'golpe') { // mandoble: la tierra se abre a los dos lados
      N = 48; this.an = 'tajo'; this.at = Math.min(.99, t / N); this.vx = t < 14 ? f * 1.6 : 0; if (t === 12) { Snd.fx('heavy'); this.rasgo('tajo', f, 10, -28); } if (t > 11 && t < 22) this.strike(this.adelante(88, 78, 22), this.dmg * 3.3, 6); if (t === 15) { Snd.fx('slam'); G.shake = 10; G.dust(this.x + f * 40, this.y, 18); for (const s of [1, -1]) this.fr({ k: 'onda', x: this.x + s * 34, vx: s * 3.6, w: 18, h: 26, dmg: 1.3, life: 44 }); } tz(16);
    } else { // media luna: el tajo sale despedido
      this.an = 'tajo'; this.at = Math.min(.99, t / N); this.vx = t < 10 ? f * 4.2 : this.vx * .78; if (t === 6) { Snd.fx('heavy'); G.shake = 4; this.rasgo('tajo', f, 10, -28); } if (t > 5 && t < 18) this.strike(this.adelante(84, 74, 18), this.dmg * 3, 5); if (t === 11) this.fr({ k: 'onda', x: this.x + f * 50, vx: f * 5, w: 20, h: 34, dmg: 1.1, life: 46 }); tz(12);
    }
    if (t >= N) this.set('idle');
  },
  plegaria(V) {
    const f = this.face, m = V.mag; Snd.fx('cast'); G.shake = 3;
    if (V.plegaria === 'cuchillos') for (let i = -2; i < 3; i++) this.fr({ k: 'daga', x: this.x + f * 14, y: this.y - 26 + i * 2, vx: f * 6 * Math.cos(i * .17), vy: 6 * Math.sin(i * .17), w: 16, h: 10, dmg: .8 * m, life: 60 });
    else if (V.plegaria === 'espinas') { Snd.fx('stone'); for (const s of [1, -1]) for (let i = 0; i < 4; i++) this.fr({ k: 'pilar', x: this.x + s * (28 + i * 24), vx: s * .01, w: 20, h: 48, dmg: 2 * m, wait: 1 + i * 5, life: 34 }); }
    else if (V.plegaria === 'hoz') this.fr({ k: 'hoz', x: this.x + f * 18, y: this.y - 24, vx: f * 6.6, w: 34, h: 30, dmg: 1.2 * m, life: 110 });
    else if (V.plegaria === 'picas') for (let i = 0; i < 5; i++) { const x = this.x + f * (34 + i * 27); let y = this.y - 40, n = 0; while (n++ < 7 && !this.sol(x, y - 34)) y -= 16; if (!this.sol(x, y)) this.fr({ k: 'pica', im: 'pica', x, y, vy: 8, w: 14, h: 40, dmg: 2 * m, wait: 1 + i * 5, life: 70 }); }
    else for (const vy of V.abanico ? [-1.5, 0, 1.5] : [0]) this.fr({ k: 'saeta', x: this.x + f * 20, y: this.y - 25, vx: f * 6.4, vy, w: 34, h: 18, dmg: 2 * m * (V.abanico ? .6 : 1), life: 70 });
  }
});
const i_ = t => t >> 2 & 1;

// ───── Jefes de la soga
Object.assign(Foe.prototype, {
  piso() { this.vy = Math.min(7, this.vy + GR); this.move(); },
  aviso(h = 128) { G.fxs.push({ k: 'tell', t: 0, x: this.x, y: this.y - h }); },
  onda(d, v, dm, h = 18) { G.shots.push({ k: 'onda', x: this.x + d, y: this.y, vx: v, vy: 0, w: 16, h, dmg: dm, t: 0, life: 100, un: 1 }); },
  // Don Álvaro: tajo alto, aspa a la carrera, salto, guardia que castiga y medias lunas
  hidalgo() {
    const P = G.pl, dx = P.x - this.x, ad = Math.abs(dx), t = this.t, p2 = this.hp < this.mhp * .5, W = G.room.w * T, v = p2 ? .78 : 1; this.an = 'idle'; this.at = t / 90 % 1; if (!this.awake) return;
    if (p2 && !this.rage && this.st === 'idle') { this.rage = true; this.set('rugir'); Snd.fx('roar'); }
    if (this.st === 'rugir') { this.an = 'rugir'; this.at = Math.min(.99, t / 80); this.vx = 0; if (t === 34) { G.shake = 9; Snd.fx('parry'); if (this.rage) for (const s of [1, -1]) this.onda(s * 40, s * 3.4, 13); } if (t > 82) this.set('idle'); }
    else if (this.st === 'idle') { this.face = Math.sign(dx) || 1; this.vx = lerp(this.vx, ad > 84 ? this.face * 1.35 : ad < 40 ? -this.face * .8 : 0, .1); if (Math.abs(this.vx) > .3) { this.an = 'walk'; this.at = t / 50 % 1; if (t % 25 === 0) Snd.fx('land'); } if (t > 46 * v) { this.vx = 0; this.set(ad < 100 ? this.pick(['tajo', 'tajo', 'aspa', 'guardia', 'salto']) : this.pick(p2 ? ['lunas', 'salto', 'aspa', 'lunas'] : ['salto', 'aspa', 'lunas'])); } }
    else if (this.st === 'tajo') { const w = 34 * v | 0; if (t < w) { this.an = 'wind'; this.at = Math.min(.99, t / w * 1.25); if (t < w - 10) this.face = Math.sign(dx) || 1; if (t === w - 9) this.aviso(); } else { const q = t - w; this.an = 'atk'; this.at = Math.min(.99, q / 40); if (q === 0) { Snd.fx('heavy'); this.vx = this.face * 4; } this.vx *= .88; if (q === 7) G.fxs.push({ k: 'big', t: 0, own: this, f: this.face, dx: 28, dy: -56 }); if (q > 6 && q < 15) this.attackHit([-6, -120, 114, 118], 22); if (q === 11) { Snd.fx('slam'); G.shake = 7; G.dust(this.x + this.face * 70, this.y, 10); } if (q > 42) { if (p2 && !this.twice) { this.twice = true; this.set('aspa', 8); } else { this.twice = false; this.set('idle'); } } } }
    else if (this.st === 'aspa') { const w = 30 * v | 0; if (t < w) { this.an = 'wind2'; this.at = Math.min(.99, t / w * 1.2); if (t < w - 8) this.face = Math.sign(dx) || 1; if (t === w - 9) this.aviso(); } else { const q = t - w; this.an = 'atk2'; this.at = Math.min(.99, q / 44); if (q === 0) { Snd.fx('heavy'); this.vx = this.face * 8; } this.vx *= .93; if (q < 16 && q % 3 === 0) G.dust(this.x - this.face * 16, this.y, 2); if (q === 5) G.fxs.push({ k: 'tajo', t: 0, own: this, f: this.face, dx: 34, dy: -54 }); if (q > 4 && q < 18) this.attackHit([-4, -96, 112, 92], 19); if (q > 46) this.set('idle'); } }
    else if (this.st === 'guardia') { this.an = 'wind2'; this.at = .5 + sn(t / 40) * .08; this.vx = 0; this.face = Math.sign(dx) || 1; if (t % 9 === 0) G.part(this.x + this.face * 26, this.y - 50, 0, -.4, 20, '#c8fff6', 0); if (t > 66) this.set('idle', 20); }
    else if (this.st === 'salto') { if (t < 22) { this.an = 'wind'; this.at = t / 22; this.vx = 0; this.face = Math.sign(dx) || 1; } else if (t === 22) { this.vy = -8.8; this.vx = clamp(dx / 46, -5, 5); Snd.fx('roar'); this.an = 'leap'; } else if (!this.land) { this.an = 'leap'; this.at = t / 20 % 1; if (this.g && t > 26) { this.land = t; this.vx = 0; Snd.fx('slam'); G.shake = 11; G.dust(this.x, this.y, 20); for (const s of [1, -1]) this.onda(s * 26, s * 3.4, 14); if (Math.abs(P.x - this.x) < 48 && P.y > this.y - 50) P.hit(22, this.x, { un: 1 }); } } else { this.an = 'atk'; this.at = Math.min(.95, .35 + (t - this.land) / 60); if (t > this.land + 36) { this.land = 0; this.set('idle'); } } }
    else if (this.st === 'lunas') { const c = 26, n = p2 ? 4 : 3, i = t / c | 0, q = t % c; this.vx = 0; if (i < n) { this.an = i & 1 ? 'atk2' : 'atk'; this.at = Math.min(.6, q / c * .62); if (q === 0) this.face = Math.sign(dx) || 1; if (q === 11) { Snd.fx('slash'); this.onda(this.face * 46, this.face * 4.6, 14, i & 1 ? 20 : 18); G.fxs.push({ k: 'big', t: 0, own: this, f: this.face, dx: 26, dy: -46 }); } } else if (t > n * c + 22) this.set('idle'); }
    else if (this.st === 'stun') { this.an = 'stun'; this.at = t / 50 % 1; this.vx = 0; if (t > this.stT) this.set('idle'); }
    this.piso(); this.x = clamp(this.x, 34, W - 34);
  },
  // La Zarza: embiste a dentelladas, siembra raíces bajo los pies, escupe y se entierra
  zarza() {
    const P = G.pl, dx = P.x - this.x, ad = Math.abs(dx), t = this.t, p2 = this.hp < this.mhp * .5, W = G.room.w * T, tierra = n => G.dust(this.x + (Math.random() - .5) * 40, this.y, n); this.an = 'idle'; this.at = t / 70 % 1; if (!this.awake) return; if (this.st !== 'cava' && this.st !== 'sale') { this.hund = 0; this.nada = false; }
    const raiz = (x, w) => G.shots.push({ k: 'pilar', x: clamp(x, 20, W - 20), y: this.y, vx: 0, vy: 0, w: 16, h: 46, dmg: 15, t: 0, wait: w, life: 50, un: 1 });
    if (this.st === 'rugir') { this.an = 'rugir'; this.at = Math.min(.99, t / 70); this.vx = 0; if (t % 12 === 0) G.shake = 6; if (t > 72) this.set('idle'); }
    else if (this.st === 'idle') { this.face = Math.sign(dx) || 1; this.vx = lerp(this.vx, ad > 80 ? this.face * 1.6 : 0, .1); if (Math.abs(this.vx) > .3) { this.an = 'walk'; this.at = t / 34 % 1; if (t % 17 === 0) tierra(3); } if (t > (p2 ? 32 : 50)) { this.vx = 0; this.set(this.pick(ad < 120 ? ['muerde', 'muerde', 'raices', 'escupe', 'cava'] : ['muerde', 'raices', 'escupe', 'cava'])); } }
    else if (this.st === 'muerde') { const w = p2 ? 24 : 32; if (t < w) { this.an = 'wind'; this.at = Math.min(.99, t / w * 1.2); if (t < w - 8) this.face = Math.sign(dx) || 1; if (t === w - 9) this.aviso(112); } else { const q = t - w; this.an = 'atk'; this.at = Math.min(.99, q / 36); if (q === 0) { Snd.fx('roar'); this.vx = this.face * 6.4; this.vy = -3.2; } this.vx *= .955; if (q > 4 && q < 18) this.attackHit([0, -96, 66, 92], 20); if (q === 16) { Snd.fx('slam'); G.shake = 6; tierra(12); } if (q > 38) { if (p2 && !this.twice) { this.twice = true; this.set('muerde', 8); } else { this.twice = false; this.set('idle'); } } } }
    else if (this.st === 'raices') { this.an = 'cava'; this.at = t / 26 % 1; this.vx = 0; if (t % 6 === 0) tierra(2); const n = p2 ? 8 : 6; if (t >= 18 && (t - 18) % 15 === 0 && (t - 18) / 15 < n) { raiz(P.x + P.vx * 12, 30); if (p2) raiz(P.x + P.vx * 12 + 44 * this.face, 38); } if (t > 18 + n * 15 + 40) this.set('idle'); }
    else if (this.st === 'escupe') { this.an = 'rugir'; this.at = t < 24 ? t / 24 * .4 : .5; this.vx = 0; this.face = Math.sign(dx) || 1; const n = p2 ? 7 : 5; if (t === 26) { Snd.fx('fire'); for (let i = 0; i < n; i++) { const a = -.95 + i * 1.15 / (n - 1); G.shots.push({ k: 'llama', im: 'bola', esc: .8, x: this.x + this.face * 38, y: this.y - 62, vx: this.face * 2.9 * Math.cos(a), vy: 2.9 * Math.sin(a), w: 12, h: 12, dmg: 13, t: 0, life: 150, brk: 1, own: this }); } } if (t > 64) this.set('idle'); }
    else if (this.st === 'cava') { this.an = 'cava'; this.at = t / 18 % 1; this.vx = 0; this.hund = Math.min(1, t / 26); this.nada = t > 14; if (t % 3 === 0) tierra(3); if (t === 4) Snd.fx('stone'); if (t > 26 && t < 74) this.x += clamp(P.x - this.x, -4.6, 4.6); if (t > 96) { this.set('sale'); Snd.fx('roar'); Snd.fx('slam'); G.shake = 11; tierra(26); this.face = Math.sign(P.x - this.x) || 1; if (Math.abs(P.x - this.x) < 40 && P.y > this.y - 64) P.hit(20, this.x, { un: 1 }); for (const s of [-1, 1]) for (let i = 1; i < (p2 ? 5 : 3); i++) raiz(this.x + s * (30 + i * 26), 6 + i * 7); } }
    else if (this.st === 'sale') { this.an = 'rugir'; this.at = Math.min(.95, .4 + t / 90); this.nada = false; this.hund = Math.max(0, 1 - t / 9); if (t > 52) this.set('idle'); }
    else if (this.st === 'stun') { this.an = 'stun'; this.at = t / 50 % 1; this.vx = 0; if (t > this.stT) this.set('idle'); }
    this.piso(); this.x = clamp(this.x, 48, W - 48);
  },
  // La Encina: tres fases; garras, abrazo, frutos con cara, raíces, latido y los que cuelgan de ella
  encina() {
    const P = G.pl, dx = P.x - this.x, ad = Math.abs(dx), t = this.t, r = this.hp / this.mhp, fa = r < .3 ? 3 : r < .65 ? 2 : 1, v = [0, 1, .88, .76][fa], W = G.room.w * T; this.an = 'idle'; this.at = t / 100 % 1; if (!this.awake) return;
    if (fa > (this.fase || 1) && this.st === 'idle') { this.fase = fa; this.set('rugir'); Snd.fx('roar'); Snd.fx('scream'); }
    if (this.st === 'rugir') { this.an = 'rugir'; this.at = Math.min(.99, t / 84); this.vx = 0; if (t === 34) { G.shake = 14; Snd.fx('bell'); if (this.fase) G.rings.push({ x: this.x, y: this.y - 74, r: 10, max: 460, sp: 2.6, dmg: 14 }); } if (t > 86) this.set('idle'); }
    else if (this.st === 'idle') { this.face = Math.sign(dx) || 1; this.vx = lerp(this.vx, ad > 105 ? this.face * .85 : 0, .06); if (t % 34 === 0 && Math.abs(this.vx) > .4) { G.shake = 2.5; Snd.fx('land'); G.dust(this.x, this.y, 5); } if (t > 58 * v) { this.vx = 0; this.set(this.pick(ad < 120 ? ['zarpa', 'zarpa', 'abrazo', 'frutos', 'raices', ...(fa > 1 ? ['latido'] : [])] : ['frutos', 'raices', 'zarpa', ...(fa > 1 ? ['latido', 'cuelgan'] : [])])); } }
    else if (this.st === 'zarpa') { const w = 42 * v | 0; if (t < w) { this.an = 'wind'; this.at = Math.min(.99, t / w * 1.2); if (t < w - 12) this.face = Math.sign(dx) || 1; if (t === w - 9) this.aviso(166); } else { const q = t - w; this.an = 'atk'; this.at = Math.min(.99, q / 42); if (q === 0) { Snd.fx('heavy'); this.vx = this.face * 4; } this.vx *= .88; if (q > 7 && q < 17) this.attackHit([0, -128, 84, 126], 24); if (q === 12) { Snd.fx('slam'); G.shake = 12; G.dust(this.x + this.face * 60, this.y, 20); this.onda(this.face * 70, this.face * 3.4, 15); if (fa > 2) this.onda(this.face * 40, -this.face * 3.4, 15); } if (q > 46) this.set('idle'); } }
    else if (this.st === 'abrazo') { const w = 34 * v | 0; if (t < w) { this.an = 'wind2'; this.at = Math.min(.99, t / w * 1.1); if (t === w - 9) this.aviso(166); } else { const q = t - w; this.an = 'atk2'; this.at = Math.min(.99, q / 38); if (q === 4) Snd.fx('heavy'); if (q > 6 && q < 16) { this.attackHit([-84, -112, 168, 90], 20); } if (q === 10) G.shake = 7; if (q > 42) this.set('idle'); } }
    else if (this.st === 'frutos') { this.an = 'rezo'; this.at = t / 50 % 1; this.vx = 0; const c = [0, 13, 10, 8][fa]; if (t >= 24 && t < 128 && (t - 24) % c === 0) { const i = (t - 24) / c, x = i % 3 === 0 ? P.x + P.vx * 14 : 24 + Math.random() * (W - 48); G.shots.push({ k: 'bronce', im: 'craneo', esc: .62, x: clamp(x, 20, W - 20), y: 14, vx: 0, vy: 0, w: 16, h: 18, dmg: 15, t: 0, wait: 36, life: 200, mark: 1, un: 1 }); } if (t > 158) this.set('idle'); }
    else if (this.st === 'raices') { this.an = 'wind2'; this.at = Math.min(.99, t / 20); this.vx = 0; const n = W / 32 | 0; if (t === 22) { Snd.fx('stone'); G.shake = 6; for (const s of fa > 1 ? [1, -1] : [this.face]) for (let i = 1; i < n; i++) { const x = this.x + s * (34 + i * 30); if (x > 16 && x < W - 16) G.shots.push({ k: 'pilar', x, y: this.y, vx: 0, vy: 0, w: 16, h: 46, dmg: 16, t: 0, wait: 14 + i * 7, life: 46, un: 1 }); } } if (t > 96) this.set('idle'); }
    else if (this.st === 'latido') { this.an = 'rezo'; this.at = t / 40 % 1; this.vx = 0; if (t % 40 === 24 && t < (fa > 2 ? 150 : 110)) { Snd.fx('bell'); G.shake = 6; G.rings.push({ x: this.x, y: this.y - 74, r: 10, max: 460, sp: 2.8, dmg: 14 }); } if (t > (fa > 2 ? 170 : 130)) this.set('idle'); }
    else if (this.st === 'cuelgan') { this.an = 'rezo'; this.at = t / 50 % 1; this.vx = 0; if (t === 28) { Snd.fx('scream'); for (const s of [-1, 1]) if (G.ents.filter(e => e.k === 'exhu' && e.hp > 0).length < 2) { const e = new Foe('exhu', clamp(P.x + s * 86, 30, W - 30), this.y); e.D = { ...e.D, tears: 0 }; e.set('rise'); G.ents.push(e); } } if (t > 64) this.set('idle'); }
    else if (this.st === 'stun') { this.an = 'stun'; this.at = t / 50 % 1; this.vx = 0; if (t > this.stT) this.set('idle'); }
    this.piso(); this.x = clamp(this.x, 66, W - 66);
  }
});
