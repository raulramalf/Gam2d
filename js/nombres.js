// Los trece nombres: cada ahorcado guarda dentro su última semana. Las salas se componen con una semilla fija, así que son iguales para todo el mundo.
const PENAS = {
  nada: ['Sin pena', 'Solo pesa la sal.'], prisa: ['Prisa', 'Los enemigos se mueven más deprisa.'], oscuro: ['Apagón', 'Apenas verás más allá de tus manos.'], sed: ['Sed', 'Los cirios curan la mitad.'],
  viento: ['Vendaval', 'El viento empuja, y cambia de lado.'], corona: ['Capataces', 'En cada sala vigila un enemigo mayor.'], eco: ['Eco', 'Cada enemigo se levanta una segunda vez.'], pluma: ['Levedad', 'Aquí todo pesa menos, también tú.'],
  lluvia: ['Lluvia de cráneos', 'Mira arriba: avisan antes de caer.'], rezo: ['Vigilia', 'El duelo se recupera solo, pero los enemigos aguantan más.'], cristal: ['Cristal', 'Tú hieres mucho más. Ellos también.'], sangre: ['Herida abierta', 'Pierdes vida sin parar y la recuperas golpeando.'], todo: ['La última hora', 'A oscuras, bajo los cráneos, y nadie se queda en el suelo.']
};
const DIAS = ['Lunes', 'Martes', 'La última hora'];
// n nombre, p presentación, z zona de cada noche, pe pena, l luz, b jefe, r recuerdos, v antes y después, q [verdad, consuelo], e epílogo, cl frase según la clase
const HOMBRES = [null,
  { n: 'Tomás Raya', en: ['camino', 53, 15], z: ['pueblo', 'salinas', 'osario'], pe: 'nada', l: '#d8c0b0', b: { t: 'Tomás, el de los sacos', sk: 'costal', w: 26, h: 56, e: 1.35, a: ['tajo', 'salto', 'carrera'] },
    p: 'Un hombre encorvado busca un saco que ya lleva encima. No recuerda cómo se llama.',
    r: [['Un saco de arpillera', 'Lunes. Cargas cuarenta sacos. En el último metes la mano y no falta nada. Tú lo juras. Nadie te ha preguntado todavía.'], ['La báscula', 'Martes. El encargado pesa tres veces y apunta otra cosa. «Nueve puñados», dice. Tú sabes contar hasta nueve. No te sale.'], ['La cuesta', 'Os hacen subir de noche. Pides llevar tú la soga, por costumbre. Te dejan.']],
    v: [['Déjame llevarlo. Si lo suelto, dirán que lo he robado.'], ['Pues no pesaba tanto.']], q: ['Le dices que cargó él mismo con la soga. Se ríe despacio. «Menos mal. Si la lleva otro, la moja.»', 'Le dices que el saco era de harina, para el pan de su casa. Se lo echa al hombro y se va silbando.'], e: 'Tomás Raya dejó el saco en la puerta de la iglesia. Estaba vacío.' },
  { n: 'Blas Corrales', en: ['plaza', 26, 20], z: ['pueblo', 'osario', 'aljibe'], pe: 'prisa', l: '#d0b8c8', b: { t: 'Blas, el que corría', sk: 'flag', w: 18, h: 46, e: 1.45, a: ['carrera', 'tajo', 'niebla'] },
    p: 'Un muchacho da vueltas al pozo. Dice que si para, lo alcanzan.',
    r: [['Unas alpargatas nuevas', 'Lunes. Las has pagado a plazos. En la taberna las subes a la mesa para que las vean. Te ríes el que más.'], ['La puerta del corral', 'Martes. Oyes caballos. Podías haber saltado la tapia, que con esas alpargatas se salta. Vuelves a avisar a los otros.'], ['Un pie descalzo', 'Has perdido una por el camino. Pides que te la busquen. Alguien te dice que luego.']],
    v: [['¡Corre! ¡Que vienen! ¿O eres tú la que viene?'], ['Ya. Ya me paro.']], q: ['Le dices que pudo escapar y volvió. «¿Volví? Mira qué tonto», dice, y se le nota orgulloso.', 'Le dices que llegó a la sierra y no lo cogieron. Mira sus pies. Prefiere creerte.'], e: 'Blas Corrales salió del pueblo andando, sin ninguna prisa.', cl: { tornera: 'Compadre, a ti te esperamos el lunes. Dijiste que estabas cansado.' } },
  { n: 'Ginés Pardo', en: ['calle', 54, 22], z: ['pueblo', 'arrabal', 'osario'], pe: 'oscuro', l: '#4a4252', b: { t: 'Ginés, el tuerto', sk: 'cirial', w: 20, h: 50, e: 1.45, a: ['abanico', 'tajo', 'pilares'] },
    p: 'Un viejo sostiene un farol sin llama y te pregunta si es de día.',
    r: [['Un ojo de vidrio', 'Lunes. Se te cae en el vino y nadie quiere pescarlo. Lo pesca el novio, que es buen chico.'], ['La ventana del despacho', 'Martes. Con el ojo bueno ves al encargado rehacer las cuentas de abajo arriba. Lo cuentas. Dicen que con un ojo se ve la mitad.'], ['El farol del patio', 'Te toca alumbrar a los demás. Cuando se apaga, das las gracias.']],
    v: [['Acércate a la luz. No, a esa no. A la otra.'], ['Anda. Si era de día.']], q: ['Le dices que vio la verdad y no le creyeron. «Con un ojo basta. Lo que falta son orejas.»', 'Le dices que al final todos le creyeron. Se quita el ojo de vidrio y te lo da para que lo guardes.'], e: 'Ginés Pardo contó a todo el que quiso oírlo lo que había visto por la ventana.' },
  { n: 'Andrés Lucena', en: ['osario', 53, 32], z: ['osario', 'salinas', 'aljibe'], pe: 'sed', l: '#b8c4c0', b: { t: 'Andrés, el padre', sk: 'exhu', w: 20, h: 50, e: 1.55, a: ['pilares', 'llama', 'tajo', 'salto'] },
    p: 'Un hombre joven tiene la boca llena de sal. Hace el gesto de coger a alguien de la mano.',
    r: [['Un vaso pequeño', 'Lunes. Tu hija te trae el agua a la salina, como todos los días. Te pregunta cómo encuentras luego el camino a casa. «Por las piedras blancas», le dices.'], ['Las piedras blancas', 'Martes. Vuelves y hay un caminito de sal desde la salina hasta tu puerta. Nueve montones. Lo barres con el pie antes de que lo vea nadie.'], ['El cuarto por la izquierda', 'Preguntan quién ha sido. Callas. Los otros doce te miran, y ninguno sabe que tú lo sabes.']],
    v: [['No fue nadie. Apunta eso. No fue nadie.'], ['¿La has visto? ¿Ha crecido?']], q: ['Le dices que su silencio colgó a doce. «Ya. Y volvería a callarme.» No te pide perdón.', 'Le dices que la niña no lo sabrá nunca. Te aprieta la mano. La suya está áspera y seca.'], e: 'Andrés Lucena bajó por la cuesta siguiendo unas piedras blancas.', cl: { doncella: 'Tú servías arriba. Dime que nadie barrió el patio de casa y encontró la sal.' } },
  { n: 'Fermín Osuna', en: ['salinas', 99, 15], z: ['salinas', 'pueblo', 'torre'], pe: 'viento', l: '#dccfd6', b: { t: 'Fermín, el molinero', sk: 'costal', w: 24, h: 54, e: 1.25, a: ['abanico', 'carrera', 'lluvia', 'tajo'] },
    p: 'Un hombre se sujeta el sombrero con las dos manos. Aquí dentro no hay viento.',
    r: [['Un aspa rota', 'Lunes. El molino lleva parado desde el sábado. Sin molino no hay sal molida, y sin sal molida no hay jornal. No se lo dices a nadie.'], ['La carta al dueño', 'Martes. Escribes que el aspa se rompió sola y que descuenten lo tuyo. Don Álvaro contesta con dos palabras: «Todos responden».'], ['El sombrero', 'Arriba sopla fuerte. Te preocupa el sombrero. Es lo último que te preocupa.']],
    v: [['¡Agárrate, que nos lleva!'], ['Ha parado. ¿Oyes? No se oye nada.']], q: ['Le dices que el aspa la cortaron para tener excusa. «Con sierra, ¿verdad? Vi el serrín. Lo soplé.»', 'Le dices que el molino vuelve a girar. Levanta la cabeza para oírlo.'], e: 'Fermín Osuna arregló el aspa. Nadie se lo había pedido.' },
  { n: 'Lucas Ibarra', en: ['camposanto', 10, 15], z: ['camposanto', 'colegiata', 'osario'], pe: 'corona', l: '#c9b4cc', b: { t: 'Lucas, el monaguillo', sk: 'hereje', w: 22, h: 52, e: 1.4, a: ['abanico', 'anillo', 'niebla', 'pilares'] },
    p: 'Un hombre reza una misa entera y siempre se atasca en la misma palabra.',
    r: [['Una vinajera', 'Lunes. De niño ayudabas en misa. En la taberna imitas al cura y se cae una silla de la risa.'], ['El confesionario', 'Martes. Vas a pedir que alguien interceda. El cura escucha, cierra la ventanilla y sube la cuesta de los Álvarez.'], ['La palabra', 'Los demás te piden que digas algo. Te lo sabes todo menos una palabra. Es «descansen».']],
    v: [['Per istam sanctam... per istam... ¿cómo seguía?'], ['Descansen. Era descansen.']], q: ['Le dices que lo vendió el cura. «Entonces la misa la doy yo.» Y la da, entera, sin mirarte.', 'Le dices que la palabra no hacía falta. La dice igualmente, y le sale a la primera.'], e: 'Lucas Ibarra terminó la misa. Duró trece años menos de lo que parecía.' },
  { n: 'Simón Vega', en: ['aljibe', 28, 24], z: ['aljibe', 'camposanto', 'convento'], pe: 'eco', l: '#a8c0b8', b: { t: 'Simón, el que repetía', sk: 'tambor', w: 22, h: 48, e: 1.6, a: ['anillo', 'llama', 'salto', 'pilares'] },
    p: 'Un hombre repite todo lo que dices. Un poco antes de que lo digas.',
    r: [['Una copla', 'Lunes. Cantas la de los trece mozos. Te la acabas de inventar, porque sois trece a la mesa. A todos les hace gracia.'], ['La segunda estrofa', 'Martes. La oyes en boca de un mozo de los Álvarez. Ha cambiado el final.'], ['El estribillo', 'La cantáis subiendo, bajito. Hay quien desafina a propósito para no llorar.']],
    v: [['Trece mozos sin cenar. Trece mozos sin cenar. Trece.'], ['Esa no la canto más.']], q: ['Le dices que su copla les dio la idea del número. Se tapa la boca. Luego canta otra, sin números.', 'Le dices que la copla la hizo otro. «Pues era mala», dice, y se le quita un peso.'], e: 'Simón Vega se fue cantando. Esta vez nadie la repitió.' },
  { n: 'Mateo Quirós', en: ['convento', 9, 22], z: ['convento', 'arrabal', 'camposanto'], pe: 'pluma', l: '#b9b2cf', b: { t: 'Mateo, el de los tejados', sk: 'gata', w: 36, h: 36, e: 1.7, a: ['salto', 'carrera', 'salto', 'niebla', 'lluvia'] },
    p: 'Un hombre camina sin tocar el suelo y pide perdón a cada paso.',
    r: [['Una teja', 'Lunes. Por las tardes arreglas tejados. Desde el de los Álvarez se ve una habitación con trece pares de zapatos dibujados en un papel.'], ['La escalera', 'Martes. Bajas demasiado tarde a decirlo. Los números ya están escritos debajo de cada par: las tallas.'], ['Los pies en el aire', 'No es la primera vez que estás tan alto. Buscas con la vista tejas sueltas. Hay dos.']],
    v: [['No mires abajo. Abajo es donde estamos.'], ['Suelo. Qué cosa más rara.']], q: ['Le dices que lo tenían pensado desde antes de la sal. «Lo sé. Tenían mi talla.»', 'Le dices que nadie habría podido avisar. Baja un pie, luego el otro.'], e: 'Mateo Quirós arregló las dos tejas y bajó por la escalera, como las personas.', cl: { doncella: 'Tú viste el papel encima de la cómoda. Le quitaste el polvo. No pasa nada. Yo también lo vi.' } },
  { n: 'Rufino Salas', en: ['nave', 14, 22], z: ['colegiata', 'torre', 'convento'], pe: 'lluvia', l: '#cbbccc', b: { t: 'Rufino, el enterrador', sk: 'huesudo', w: 20, h: 50, e: 1.6, a: ['lluvia', 'llama', 'tajo', 'pilares', 'salto'] },
    p: 'Un hombre se tapa la cabeza con una pala y mira al techo.',
    r: [['Una pala', 'Lunes. Le ayudas a Eusebio con los hoyos. Hoy os han encargado trece y habéis bromeado con la peste.'], ['Trece hoyos', 'Martes. Los has cavado tú. Buenos, hondos, con las esquinas rectas. Te tumbas en uno para medirlo. Te viene justo.'], ['La tierra', 'Al final no los usan. Os dejan arriba. Tanto cavar para nada.']],
    v: [['¡Cuidado, que caen! Siempre caen de donde no hay nada.'], ['Era yo, que tiraba la tierra.']], q: ['Le dices que cavó su propio hoyo. «Y bien cavado», contesta. Te enseña las esquinas.', 'Le dices que los hoyos eran para plantar olivos. Se imagina los olivos. Tarda un rato.'], e: 'Rufino Salas plantó trece olivos en trece hoyos muy rectos.' },
  { n: 'Damián Cruz', en: ['torre', 17, 66], z: ['torre', 'colegiata', 'arrabal'], pe: 'rezo', l: '#d6d2c8', b: { t: 'Damián, el soldado', sk: 'salinero', w: 20, h: 50, e: 1.45, a: ['carrera', 'tajo', 'lluvia', 'anillo', 'carrera'] },
    p: 'Un hombre hace guardia delante de una pared. Te pide el santo y seña.',
    r: [['Una medalla', 'Lunes. La empeñas para pagar la ronda. Te la dieron por no disparar un día, y nunca lo has explicado bien.'], ['El fusil del guarda', 'Martes. Podrías quitárselo. Sabes cómo. Miras al chico que lo sostiene: tiembla más que tú.'], ['El santo y seña', 'Os ponen en fila. Te cuadras. Los demás te imitan, y quedáis todos muy derechos.']],
    v: [['¡Alto! ¿Quién vive?'], ['Nadie. Descansen armas.']], q: ['Le dices que pudo salvarlos con aquel fusil. «Pude matar a un crío. Ya había hecho las cuentas.»', 'Le dices que el chico del fusil desertó por él. Se le afloja la mandíbula. Se sienta.'], e: 'Damián Cruz desempeñó la medalla y se la dio a un chico que temblaba.', cl: { lancero: 'Tú estabas en el camino. Nos saludaste. Yo te devolví el saludo, que conste.' } },
  { n: 'Elías Montero', en: ['arrabal', 37, 15], z: ['arrabal', 'erial', 'colegiata'], pe: 'cristal', l: '#a9c2cc', b: { t: 'Elías, el de la navaja', sk: 'bravo', w: 20, h: 50, e: 1.4, a: ['tajo', 'niebla', 'tajo', 'carrera', 'abanico'] },
    p: 'Un hombre afila una navaja que ya casi no tiene hoja.',
    r: [['Una navaja', 'Lunes. Juras delante de todos que si don Álvaro vuelve a bajar el jornal, le rajas. Te aplauden. Te invitan a otra.'], ['Las dos espadas', 'Martes. Lo tienes delante, solo, a dos pasos. La navaja está en el bolsillo. Dices: «Buenas tardes, don Álvaro».'], ['El bolsillo', 'Te registran y la encuentran. «¿Y esto?» «Para el queso», dices. Era verdad.']],
    v: [['Hoy sí. Hoy sí que lo hago. Ponte ahí.'], ['Para el queso. Era para el queso.']], q: ['Le dices que tuvo ocasión y dio las buenas tardes. «Uno está educado», dice, y tira la navaja.', 'Le dices que don Álvaro le tenía miedo. Se guarda eso donde antes llevaba la navaja.'], e: 'Elías Montero se cortó un trozo de queso y lo partió en trece.' },
  { n: 'Julián Rey', en: ['erial', 77, 15], z: ['erial', 'convento', 'torre'], pe: 'sangre', l: '#c4d4b8', b: { t: 'Julián, el que contó', sk: 'cuenta', w: 20, h: 50, e: 1.4, a: ['pilares', 'tajo', 'salto', 'llama', 'anillo', 'abanico'] },
    p: 'Un hombre bien vestido se mira las manos. Es el único que recuerda su nombre, y no quiere decirlo.',
    r: [['Una pluma', 'Lunes. Eres el encargado. Bebes en la mesa de al lado. Te invitan a sentarte con ellos y dices que otro día.'], ['El libro de la sal', 'Martes. Faltan nueve puñados. Es una miseria. Lo apuntas porque hay que apuntarlo todo. Cuando ves lo que va a pasar, corriges la cifra. Ya la han leído.'], ['El sitio vacío', 'Eran doce jornaleros. Don Álvaro cuenta la soga: da para uno más. Te mira. «Tú los contaste», dice.']],
    v: [['Doce y uno. Doce y uno. No me sale la división.'], ['Trece. Yo también cuento.']], q: ['Le dices que su apunte los mató. «Sí», dice. Es la primera vez que no corrige nada.', 'Le dices que intentó borrar la cifra. Te enseña el dedo, todavía manchado de tinta.'], e: 'Julián Rey se sentó por fin a la mesa de al lado. Le hicieron sitio.' },
  { n: 'Martín, el hijo de Froilán', en: ['umbral', 29, 15], z: ['colegiata', 'aljibe', 'erial'], pe: 'todo', l: '#565062', b: { t: 'Martín, el novio', sk: 'novio', w: 20, h: 50, e: 1.45, a: ['tajo', 'niebla', 'anillo', 'lluvia', 'carrera', 'llama', 'pilares'] },
    p: 'Un joven con las manos muy limpias pregunta la hora. Llega tarde.',
    r: [['Una alianza', 'Lunes. Te casas mañana. Los jornaleros te invitan a la última ronda de soltero. Te vas pronto. Vuelves, porque te has dejado el anillo en la mesa.'], ['El agua del pozo', 'Martes. Te lavas las manos tres veces, que la madre de Inés se fija. En la plaza están atando a tus amigos. Preguntas por qué.'], ['El primero', 'Dices que te cambien por uno, por cualquiera. Don Álvaro dice que no cambia, que suma. Oyes dar la hora. La toca tu padre. Es la última vez que toca.']],
    v: [['Me esperan. Déjame pasar, que me esperan.', '¿Qué hora es? Dime que todavía es martes.'], ['Las tres. Son las tres.', 'Dile a mi padre que la oí.']], q: ['Le dices que Inés esperó en el agua. Se queda muy quieto. «Entonces no llego tarde. Llego.»', 'Le dices que Inés se casó y fue feliz. Sonríe. Sabe que mientes y te da las gracias.'], e: 'Martín llegó al aljibe a las tres en punto, con las manos limpias.' }
];
// Lo que se va sabiendo al juntar nombres
const HILO = {
  3: ['Tres nombres. Ninguno robó la sal.', 'Los tres recuerdan la misma mesa, el mismo vino y la misma risa. Y los tres recuerdan que alguien, fuera, dejaba caer algo blanco en el suelo.'],
  6: ['Seis nombres. La encina se ha movido.', 'Desde la plaza se ve mejor que antes, y nadie la ha acercado. Eusebio dice que siempre estuvo ahí. No lo dice convencido.', 'Tu velo pesa. En las costuras hay sal, colocada en fila, como un camino.'],
  9: ['Nueve nombres. Lo tenían pensado.', 'Las tallas de los zapatos, los hoyos, el aspa cortada. La sal solo fue la excusa. Don Álvaro le debía algo a la encina y buscaba con qué pagar.', 'Le debía trece. Ella le había dado de vivir muchos años.'],
  12: ['Doce nombres. Falta el que está borrado.', 'Alguien lo escribió en la corteza con letra de niña, y lo borró, y lo volvió a escribir. La niña de la sal no conocía al novio. Solo sabía que faltaba uno.', 'Nueve montones de sal, del trabajo a la puerta de su casa. Para que su padre no se perdiera.']
};
const NIVEL = { pueblo: 0, osario: 1, salinas: 2, camposanto: 3, aljibe: 3, convento: 4, colegiata: 5, torre: 6, arrabal: 8, erial: 10 };
Object.entries({ ermita: 1, cripta: 1.7, boda: 3, capilla: 3, campana: 2.6, solar: 5, zarzal: 7.5, umbral: 12, ahorcados: 9.5 }).forEach(([k, v]) => ROOMS[k].nivel = v);
const nombres = () => Object.keys(G.S.nom || {}).length, pena = k => { const M = G.room?.mem; if (!M) return false; const p = HOMBRES[M.m].pe; return p === k || p === 'todo' && ['oscuro', 'lluvia', 'eco'].includes(k); };

// ───── Composición de las salas
const azar = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const GENTE = { pueblo: ['cirial', 'flag', 'exhu', 'flag'], osario: ['exhu', 'beata', 'quer', 'exhu', 'costal'], salinas: ['galgo', 'salinero', 'tambor', 'galgo', 'quer'], aljibe: ['salinero', 'tambor', 'beata', 'galgo'], camposanto: ['huesudo', 'gata', 'anima', 'huesudo'], convento: ['hereje', 'ardido', 'anima', 'ardido'], colegiata: ['cirial', 'beata', 'costal', 'flag'], torre: ['quer', 'flag', 'costal', 'huesudo'], arrabal: ['salinero', 'galgo', 'ardido', 'gata', 'tambor'], erial: ['ardido', 'hereje', 'costal', 'anima', 'yegua'] };
const ADORNO = {}; for (const r of Object.values(ROOMS)) for (const d of r.d || []) if (!['velatorio', 'puerta', 'pendon', 'lampara', 'velas', 'jaula', 'colgar', 'fachada', 'retablo', 'arco', 'vidriera', 'nicho'].includes(d[0])) (ADORNO[r.zone] ||= []).push(d);
const TECHO = { osario: 1, convento: 1, colegiata: 1, aljibe: 1 };
function salaMem(m, n, r, tipo, ult) {
  const R = azar(m * 7919 + n * 613 + r * 37 + 5), ri = (a, b) => a + Math.floor(R() * (b - a + 1)), de = a => a[Math.floor(R() * a.length)], zone = HOMBRES[m].z[n], id = `m${m}_${n}_${r}`;
  const o = [], k = [], d = [], e = [], alto = [], suelo = [], G_ = [], tec = TECHO[zone]; let w, h, g, gf, s = [];
  const pj = (x, y, w_) => o.push([x, y, w_]);
  if (tipo === 'torre') { // ascenso en zigzag
    const N = ri(13, 17) + (m >> 2); w = 32; h = N * 3 + 10; g = h - 3; s = [[0, g, w, 3]]; let x = ri(4, 10), y = g;
    for (let i = 1; i < N; i++) { y -= 3; const des = i % 5 === 0; if (des) { const xx = clamp(x - 4, 2, w - 15); pj(xx, y, 13); suelo.push([xx + 3, y], [xx + 9, y]); x = xx + ri(1, 6); } else { x = clamp(x + (i >= N - 4 && x < w - 18 ? 6 : de([-6, -5, -4, 4, 5, 6])), 2, i >= N - 2 ? w - 9 : w - 8); pj(x, y, 5); if (i % 3 === 1) alto.push([x + 2, y]); } }
    { const u = o[o.length - 1]; if (u[0] + u[2] < 18) u[2] = 18 - u[0]; } y -= 3; pj(w - 13, y, 12); gf = y; suelo.push([w - 8, y], [16, g], [24, g]); s.push([0, 0, 1, g - 4], [w - 1, 0, 1, gf - 4], [w - 1, gf, 1, h - gf]);
  } else if (tipo === 'oleadas') { // plaza cerrada
    w = 46; h = 20; g = gf = 16; s = [[0, g, w, 4], [0, 0, 1, g - 4], [w - 1, 0, 1, g - 4]]; pj(8, 13, 5); pj(33, 13, 5); pj(14, 10, 5); pj(27, 10, 5); pj(20, 13, 6); d.push(...[6, 22, 38].map(x => [x, g]));
  } else {
    w = ri(88, 108) + m * 2; h = 23; g = 17; const top = tec ? 14 : 13; let x = 0; const llano = (l, ad = 1) => { if (ad && l > 8) d.push([x + (l >> 1), g]); for (let i = 0; i < l; i++) G_[x++] = g; };
    llano(10); let torres = 0;
    while (x < w - 14) { const q = R(), falta = (tipo === 'cirios' || tipo === 'llave') && torres < 3 && x > w * (torres + 1) / 4.4;
      if (falta || q < .22) { const b = x, l = 14; g = Math.max(g, top); llano(l); pj(b + 2, g - 3, 4); pj(b + 7, g - 6, 4); if (R() < .6 || falta) { pj(b + 2, g - 9, 4); alto.push([b + 4, g - 9]); } else alto.push([b + 9, g - 6]); suelo.push([b + 11, g]); torres++; }
      else if (q < .4) { const l = 3; for (let i = 0; i < l; i++) { G_[x] = g + 3; k.push([x, g + 2, 1]); x++; } llano(ri(6, 9)); suelo.push([x - 3, g]); }
      else if (q < .56) { const l = ri(1, 2) * 5 + 3; for (let i = 2; i < l - 2; i += 5) pj(x + i, g - ri(0, 1), 3); for (let i = 0; i < l; i++) { G_[x] = g + 3; k.push([x, g + 2, 1]); x++; } llano(ri(6, 9)); suelo.push([x - 3, g]); }
      else if (q < .72) { const b = g; g = clamp(g - 3, top - 1, 18); llano(ri(6, 9)); suelo.push([x - 4, g]); alto.push([x - 3, g]); g = clamp(b + ri(-1, 1), top, 18); llano(ri(5, 8)); }
      else { g = clamp(g + de([-2, -1, 1, 2]), top, 18); llano(ri(9, 14)); suelo.push([x - 5, g]); if (R() < .4) suelo.push([x - 8, g]); } }
    while (x < w) G_[x++] = g; gf = g; for (let a = 0; a < w;) { let b = a; while (b < w && G_[b] === G_[a]) b++; s.push([a, G_[a], b - a, h - G_[a]]); a = b; }
    s.push([0, 0, 1, 13], [w - 1, 0, 1, gf - 4]); g = 17; if (tec) s.push([0, 0, w, 2]);
  }
  // los adornos salen de las salas dibujadas a mano de esa misma zona
  const D = []; for (const [x, y] of d) if (ADORNO[zone]) { const q = de(ADORNO[zone]); D.push([q[0], x, y, ...q.slice(3)]); if (R() < .5) D.push(['velas', x + 3, y, 4]); }
  const L = GENTE[zone], pon = (x, y, llana) => { let f = de(L); if (f === 'yegua' && !llana) f = 'costal'; if (m < 4 && f === 'costal' && R() < .6) f = L[0]; e.push([f, x, FO[f].fly ? y - 4 : y]); };
  if (tipo !== 'oleadas') { for (const [x, y] of suelo) if (x > 12) pon(x, y); for (const [x, y] of alto) if (R() < .3 + m * .02) pon(x, y); }
  const mods = ['veloz', 'acorazado', 'explosivo', 'llamador'], mayor = (x, y) => e.push(['elite', x, y, de(L.filter(f => !FO[f].fly && f !== 'yegua')), de(mods)]);
  if (r === 0 || r === 3) { e.push(['velatorio', 6, g]); D.push(['velatorio', 6, g]); }
  if (tipo === 'mayor' || HOMBRES[m].pe === 'corona' && tipo !== 'oleadas') mayor(...(tipo === 'torre' ? [w - 6, gf] : [w - 6, gf]));
  if (tipo === 'cirios') { const c = [...alto]; for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; } for (const [x, y] of c.slice(0, 3 + (m > 5) + (m > 9))) e.push(['vela', x, y]); }
  if (tipo === 'llave') e.push(['llavin', ...alto.filter(a => a[0] > w * .3).sort((a, b) => a[1] - b[1] || b[0] - a[0])[0]]);
  if (ult) e.push(['recuerdo', w >> 1, g, m, n]);
  for (const [x, y] of suelo) if (R() < .35 && x > 10) e.push(['jarra', x, y]);
  const NI = 1 + (m - 1) * .95 + n * .35, ob = { calma: 'muerte', torre: 'subir' }[tipo] || tipo;
  return ROOMS[id] = { name: `${DIAS[n]} de ${HOMBRES[m].n.split(/[ ,]/)[0]}`, zone, w, h, s, o, k, d: D, e, nivel: NI, luz: HOMBRES[m].l, mem: { m, n, r, ob, ult }, gx: 0, gy: 0, x: [[w - 1, gf - 4, 1, 4]], ent: g, sal: gf, reja: [w - 1, gf - 4, 1, 4] };
}
for (let m = 1; m <= 13; m++) {
  const R = azar(m * 101 + 3); let ant = null;
  for (let n = 0; n < 3; n++) { const a = R() < .5 ? ['cirios', 'llave'] : ['llave', 'cirios'], T_ = ['calma', a[0], 'torre', 'mayor', a[1], 'oleadas']; let gx = 0, gy = 0;
    T_.forEach((t, r) => { const S_ = salaMem(m, n, r, t, r === 5), id = `m${m}_${n}_${r}`; S_.gx = gx; S_.gy = n * 34 + 17 - S_.ent + gy; gy += S_.sal - S_.ent; gx += S_.w; if (ant) { const P_ = ROOMS[ant]; P_.x[0].push(id, 2, S_.ent, 1); S_.x.push([0, S_.ent - 4, 1, 4, ant, P_.w - 3, P_.sal, -1]); } else S_.s.push([0, S_.ent - 4, 1, 4]); ant = id; }); }
  // sala del jefe
  const H = HOMBRES[m], id = `m${m}_j`, P_ = ROOMS[ant], b = H.b, z = H.z[2]; P_.x[0].push(id, 2, 15, 1);
  ROOMS[id] = { name: H.n, zone: z, w: 42, h: 18, gx: P_.gx + P_.w, gy: P_.gy, s: [[0, 0, 1, 11], [0, 15, 42, 3], [41, 0, 1, 18]], d: ADORNO[z] ? [7, 21, 35].map((x, i) => { const q = ADORNO[z][(m * 5 + i * 3) % ADORNO[z].length]; return [q[0], x, 15, ...q.slice(3)]; }) : [], e: [['jefe', 30, 15, 'cap' + m], ['nombre', 21, 15, m]], nivel: 1.5 + (m - 1) * .95, luz: H.l, mem: { m, n: 2, r: 6, ob: 'jefe' }, boss: { gate: [[0, 11, 1, 4]], key: 'cap' + m, trig: 9 }, x: [[0, 11, 1, 4, ant, P_.w - 3, P_.sal, -1]] };
  FO['cap' + m] = { sk: b.sk, hp: 330 + m * 14, w: b.w, h: b.h * b.e * .8 | 0, ia: 'capataz', tears: 260 + m * 60, dmg: 17, boss: b.t, poise: 1e9, scale: b.e, cap: b, sp: 1.2, humano: b.h2 };
  VOCES['cap' + m] = H.v;
  ROOMS[H.en[0]].e.push(['sombra', H.en[1], H.en[2], m]);
}

// ───── Enemigos mayores y jefes de recuerdo
class Mayor extends Foe {
  constructor(k, x, y, mod) { super(k, x, y); const D = FO[k], q = 1.35; this.D = { ...D, scale: (D.scale || 1) * q, w: D.w * 1.2, h: D.h * 1.25, box: D.box && D.box.map(v => Math.round(v * q)), rng: D.rng * 1.2, poise: mod === 'acorazado' ? 1e9 : (D.poise || 1) + 70, sp: D.sp * (mod === 'veloz' ? 1.6 : 1), wind: Math.round(D.wind * (mod === 'veloz' ? .75 : 1)), tears: D.tears * 5, rise: 0, dmg: D.dmg * 1.3 }; this.w = this.D.w; this.h = this.D.h; this.hp = this.mhp = Math.round(this.mhp * 3.4); this.mod = mod; this.mayor = true; this.x0 = this.x; this.y0 = this.y; if (this.st === 'bury') this.st = 'idle'; }
  update() { if (this.hp > 0 && this.awake && this.t % 5 === 0) G.part(this.x + (Math.random() - .5) * this.w * 1.6, this.y - Math.random() * this.h, 0, -.7, 26, { veloz: '#9cd4ee', acorazado: '#cfc0c8', explosivo: '#e8562a', llamador: '#7ed957' }[this.mod], 0); if (this.mod === 'llamador' && !this.llamo && this.hp > 0 && this.hp < this.mhp * .5) { this.llamo = 1; Snd.fx('scream'); for (const s of [-1, 1]) invoca(this.k, this.x + s * 46, this.y); } super.update(); }
  kill(x) { if (this.mod === 'explosivo') { G.rings.push({ x: this.x, y: this.y - 20, r: 8, max: 130, sp: 2.4, dmg: 14 }); Snd.fx('slam'); G.shake = 9; } super.kill(x); }
}
const invoca = (k, x, y) => { x = clamp(x, 26, G.room.w * T - 26); const e = new Foe(k, x, y); e.D = { ...e.D, tears: Math.round(e.D.tears * .3) }; e.st = 'idle'; e.set('stun'); e.stT = 34; e.awake = true; e.D.see = 999; G.ents.push(e); G.dust(x, y, 14); return e; };
Foe.prototype.capataz = function () {
  const P = G.pl, D = this.D, C = D.cap, dx = P.x - this.x, ad = Math.abs(dx), t = this.t, W = G.room.w * T, p2 = this.hp < this.mhp * .5, v = p2 ? .76 : 1, hu = D.humano, al = this.h, A = (a, q) => { this.an = hu ? { idle: 'idle', walk: 'run', wind: 'carga', atk: 'tajo', stun: 'hurt', cast: 'cast' }[a] : a === 'cast' ? 'wind' : a; this.at = clamp(q, 0, .99); };
  A('idle', t / 80 % 1); if (!this.awake) return; const mira = () => this.face = Math.sign(P.x - this.x) || 1, aviso = () => this.aviso(al + 14), fin = c => { this.set('idle', c || 0); };
  if (this.st === 'rugir') { A('cast', t / 60); this.vx = 0; if (t === 26) { G.shake = 8; if (p2) G.rings.push({ x: this.x, y: this.y - 30, r: 8, max: 220, sp: 2.4, dmg: 13 }); } if (t > 66) fin(); }
  else if (p2 && !this.rage && this.st === 'idle') { this.rage = 1; this.set('rugir'); Snd.fx('roar'); }
  else if (this.st === 'idle') { mira(); this.vx = lerp(this.vx, ad > 76 ? this.face * 1.3 : ad < 34 ? -this.face * .8 : 0, .1); if (Math.abs(this.vx) > .3) A('walk', t / 44 % 1); if (t > 50 * v) { this.vx = 0; this.set(this.pick(ad > 150 ? C.a.filter(a => a !== 'tajo').concat(p2 ? ['carrera'] : []) : C.a)); } }
  else if (this.st === 'tajo') { const w = 32 * v | 0; if (t < w) { A('wind', t / w); if (t < w - 8) mira(); if (t === w - 9) aviso(); } else { const q = t - w; A('atk', q / 30); if (q === 0) { Snd.fx('heavy'); this.vx = this.face * 5.4; } this.vx *= .9; if (q === 5) G.fxs.push({ k: 'big', t: 0, own: this, f: this.face, dx: 22, dy: -al * .5 }); if (q > 4 && q < 14) this.attackHit([-6, -al - 8, 80, al + 6], 17); if (q > 34) { if (this.n = (this.n || 0) + 1, this.n < (p2 ? 3 : 2)) this.set('tajo', 14); else { this.n = 0; fin(); } } } }
  else if (this.st === 'carrera') { const w = 36 * v | 0; if (t < w) { A('wind', t / w); mira(); if (t === w - 9) aviso(); } else { const q = t - w; A('walk', q / 14 % 1); if (q === 0) { Snd.fx('roar'); this.vx = this.face * (p2 ? 6.6 : 5.6); } if (q % 3 === 0) G.dust(this.x - this.face * 14, this.y, 2); this.attackHit([-10, -al, 40, al - 4], 16); if (this.hitX || this.x < 40 || this.x > W - 40 || q > 90) { G.shake = 8; Snd.fx('slam'); this.vx = 0; if (p2 && !this.twice) { this.twice = 1; this.set('carrera', 16); } else { this.twice = 0; this.set('stun'); this.stT = p2 ? 34 : 56; } } } }
  else if (this.st === 'salto') { if (t < 22) { A('wind', t / 22); mira(); this.vx = 0; } else if (t === 22) { this.vy = -8.4; this.vx = clamp(dx / 44, -5, 5); Snd.fx('jump2'); } else if (!this.land) { A('atk', .3); if (this.g && t > 26) { this.land = t; this.vx = 0; Snd.fx('slam'); G.shake = 9; G.dust(this.x, this.y, 18); for (const s of [1, -1]) this.onda(s * 22, s * (p2 ? 3.8 : 3.1), 13); if (Math.abs(P.x - this.x) < 38 && P.y > this.y - 46) P.hit(17, this.x, { un: 1 }); } } else { A('atk', .8); if (t > this.land + 28) { this.land = 0; if (p2 && !this.twice) { this.twice = 1; this.set('salto', 10); } else { this.twice = 0; fin(); } } } }
  else if (this.st === 'pilares') { A('cast', t / 30); this.vx = 0; const n = p2 ? 9 : 6; if (t >= 20 && (t - 20) % 11 === 0 && (t - 20) / 11 < n) { const i = (t - 20) / 11 + 1; for (const s of p2 ? [1, -1] : [this.face]) { const x = this.x + s * i * 34; if (x > 16 && x < W - 16) G.shots.push({ k: 'pilar', x, y: this.y, vx: 0, vy: 0, w: 16, h: 46, dmg: 14, t: 0, wait: 22, life: 42, un: 1 }); } } if (t === 20) Snd.fx('stone'); if (t > 40 + n * 11) fin(); }
  else if (this.st === 'abanico') { A('cast', t / 26); this.vx = 0; mira(); const n = p2 ? 7 : 5; for (const q of p2 ? [26, 52] : [26]) if (t === q) { Snd.fx('fire'); const b = Math.atan2(P.y - 20 - (this.y - al * .6), dx); for (let i = 0; i < n; i++) { const a = b + (i - (n - 1) / 2) * .24; G.shots.push({ k: 'llama', im: 'bola', x: this.x + this.face * 16, y: this.y - al * .6, vx: Math.cos(a) * 2.7, vy: Math.sin(a) * 2.7, w: 10, h: 10, dmg: 13, t: 0, life: 150, brk: 1, own: this }); } } if (t > (p2 ? 84 : 58)) fin(); }
  else if (this.st === 'lluvia') { A('cast', t / 30 % 1); this.vx = 0; const c = p2 ? 9 : 13; if (t > 20 && t < 120 && t % c === 0) craneo(t / c % 3 < 1 ? P.x + P.vx * 14 : 24 + Math.random() * (W - 48), 13); if (t > 140) fin(); }
  else if (this.st === 'anillo') { A('cast', t % 34 / 34); this.vx = 0; if (t % 34 === 24 && t < (p2 ? 100 : 60)) { Snd.fx('bell'); G.shake = 5; G.rings.push({ x: this.x, y: this.y - al * .5, r: 8, max: 380, sp: 2.7, dmg: 13 }); } if (t > (p2 ? 120 : 84)) fin(); }
  else if (this.st === 'llama') { A('cast', t / 30); this.vx = 0; if (t === 26) { Snd.fx('scream'); if (G.ents.filter(e => e.foe && !e.D.boss && e.hp > 0).length < 3) for (const s of p2 ? [-1, 1] : [1]) invoca(GENTE[G.room.zone][0], P.x + s * 80, this.y); } if (t > 56) fin(); }
  else if (this.st === 'niebla') { A('cast', t / 20); this.vx = 0; if (t < 20) { if (t % 2) G.part(this.x + (Math.random() - .5) * 30, this.y - Math.random() * al, 0, -1, 30, '#6a5a80', 0); } else if (t === 20) { this.nada = true; Snd.fx('vuelo'); this.x = clamp(P.x - P.face * 62, 40, W - 40); } else { this.nada = false; mira(); G.dust(this.x, this.y, 10); this.set('tajo', p2 ? 12 : 4); } }
  else if (this.st === 'stun') { A('stun', t / 50 % 1); this.vx = 0; if (t > this.stT) { this.stT = 0; fin(); } }
  this.piso(); this.x = clamp(this.x, 30, W - 30);
};
const craneo = (x, d) => G.shots.push({ k: 'bronce', im: 'craneo', esc: .62, x: clamp(x, 20, G.room.w * T - 20), y: Math.max(36, G.pl.y - 170), vx: 0, vy: 0, w: 16, h: 18, dmg: d, t: 0, wait: 36, life: 200, mark: 1, un: 1 });

// ───── Objetos y reglas dentro de un recuerdo
const MEM = {
  sombra(X, Y, m) { const H = HOMBRES[m], S = this.S; return prop('sombra', X, Y, { m, label: 'Hablar', use() { UI.recuerdo(m); }, get hecho() { return S.nom?.[m]; } }); },
  elite(X, Y, k, mod) { return new Mayor(k, X, Y, mod); },
  vela(X, Y) { return prop('vela', X, Y, { label: 'Encender', get off() { return this.on || !G.cerr; }, use() { this.on = true; Snd.fx('fire'); G.spark(X, Y - 20, 18); invoca(GENTE[G.room.zone][0], X + 34 * (G.pl.face), Y); G.abre(); } }); },
  llavin(X, Y) { return prop('llavin', X, Y, { label: 'Coger la llave', get off() { return !G.cerr; }, use() { this.gone = true; G.llavin = 1; Snd.fx('item'); G.toast('Llave de la verja'); G.abre(); } }); },
  recuerdo(X, Y, m, n) { const S = this.S, f = `rec:${m}:${n}`; return prop('recuerdo', X, Y, { m, n, get label() { return S.flags[f] ? 'Volver a mirar' : 'Recordar'; }, get off() { return G.ola > 0 && G.ola < 9; }, use() { const [t, d] = HOMBRES[m].r[n]; Snd.fx('bell2'); UI.talk(t, [d], () => { if (!S.flags[f]) { S.flags[f] = 1; G.leido = 1; G.abre(); } }); } }); },
  nombre(X, Y, m) { const S = this.S; return prop('nombre', X, Y, { m, w: 30, label: 'Decir su nombre', get off() { return !S.flags['j:cap' + m] || S.nom?.[m]; }, use() { UI.nombrar(m); } }); }
};
const G_EXT = {
  // al entrar: cierra la verja si la sala sigue pendiente
  memEntra(R) {
    this.ola = 0; this.llavin = 0; this.leido = 0; this.cerr = null; const M = R.mem; if (!M || M.ob === 'jefe') return; const [x, y, w, h] = R.reja, S = this.S, ok = S.flags['r:' + R.id], pon = v => { for (let j = 0; j < h; j++) R.tiles[(y + j) * R.w + x] = v; };
    if (ok || M.ob === 'subir') return pon(0); pon(6); this.cerr = M.ob; if (M.ob === 'oleadas') this.ola = 0;
  },
  vivos() { return this.ents.filter(e => e.foe && e.hp > 0).length; },
  falta() { const c = this.cerr; if (!c) return ''; if (c === 'muerte') return `Que callen todos: quedan ${this.vivos()}`; if (c === 'mayor') return 'Vence al que vigila la verja'; if (c === 'cirios') { const v = this.ents.filter(e => e.k === 'vela'); return `Cirios encendidos: ${v.filter(e => e.on).length} de ${v.length}`; } if (c === 'llave') return 'La llave está en alto'; if (c === 'oleadas') return this.ola === 0 ? 'Avanza' : this.ola < 9 ? `Oleada ${this.ola} de ${this.olas()}` : 'Recuerda lo que pasó aquí'; return ''; },
  olas() { return this.room.mem.m > 6 ? 4 : 3; },
  abre() {
    const c = this.cerr, R = this.room; if (!c) return; if (c === 'muerte' && this.vivos() || c === 'mayor' && this.ents.some(e => e.mayor && e.hp > 0) || c === 'cirios' && this.ents.some(e => e.k === 'vela' && !e.on) || c === 'llave' && !this.llavin || c === 'oleadas' && !(this.ola > 8 && this.leido)) return;
    this.cerr = null; this.S.flags['r:' + R.id] = 1; const [x, y, , h] = R.reja; for (let j = 0; j < h; j++) R.tiles[(y + j) * R.w + x] = 0; Snd.fx('slam'); Snd.fx('bell2'); this.shake = 5; this.toast('La verja se abre'); this.pl.hp = Math.min(this.pl.mhp, this.pl.hp + this.pl.mhp * .12);
  },
  memPaso() {
    const R = this.room, M = R.mem; if (!M) return; const P = this.pl, t = this.t;
    if (t % 15 === 0) for (const e of this.ents) if (e.foe && e.hp > 0 && !e.D.boss && !e.D.fly && (this.tile(Math.floor(e.x / T), Math.floor((e.y - 4) / T)) === 4 || e.y > R.h * T + 20)) e.mayor ? (e.x = e.x0, e.y = e.y0, e.vx = e.vy = 0) : e.kill();
    if (this.cerr === 'oleadas') { if (this.ola === 0 && P.x > 10 * T) this.oleada(1); else if (this.ola > 0 && this.ola < 9 && t % 20 === 0 && !this.vivos()) { if (this.ola < this.olas()) this.oleada(this.ola + 1); else { this.ola = 9; Snd.fx('bell'); this.toast('Se han callado'); if (this.S.flags[`rec:${M.m}:${M.n}`]) this.leido = 1, this.abre(); } } }
    else if (this.cerr && t % 20 === 0 && (this.cerr === 'muerte' || this.cerr === 'mayor')) this.abre();
    if (pena('lluvia') && t % 170 === 0 && M.ob !== 'jefe') craneo(P.x + P.vx * 20, 11);
    if (pena('prisa') && t % 120 === 0) for (const e of this.ents) if (e.foe && !e.D.boss && e.awake) e.prisa = 200;
    if (pena('viento') && P.st !== 'dead') { const s = t % 720 < 360 ? 1 : -1, k = Math.min(1, t % 360 / 60); if (P.st === 'idle') P.vx += s * k * (P.g ? .09 : .06); if (t % 3 === 0) this.part(this.cam.x + Math.random() * VW, this.cam.y + Math.random() * VH, s * 6, .3, 40, '#e8dcd8', 0); }
    if (pena('pluma') && !P.g && P.st !== 'climb') P.vy -= .1;
    if (pena('rezo') && t % 16 === 0) P.du = Math.min(P.mdu, P.du + 1);
    if (pena('sangre') && t % 40 === 0 && P.hp > 1 && P.st !== 'dead') P.hp -= 1;
    if (pena('eco')) for (const e of this.ents) if (e.foe && e.st === 'dead' && e.t === 40 && !e.eco && !e.D.boss && !e.D.explota) { const n = invoca(e.k, e.x, e.y); n.eco = 1; n.hp = Math.ceil(n.mhp * .5); }
  },
  oleada(n) { const m = this.room.mem.m, L = GENTE[this.room.zone].filter(k => k !== 'yegua'), P = this.pl; this.ola = n; Snd.fx('redoble'); this.toast(`Oleada ${n}`); const N = 2 + n + (m > 4) + (m > 9); for (let i = 0; i < N; i++) { const k = L[(i * 3 + n + m) % L.length], x = P.x + (i % 2 ? 1 : -1) * (90 + i * 26); invoca(k, x < 40 ? P.x + 120 + i * 20 : x > 45 * T ? P.x - 120 - i * 20 : x, FO[k].fly ? 11 * T : 16 * T); } if (n === this.olas()) this.ents.push(new Mayor(L.find(k => !FO[k].fly), clamp(P.x + 160 > 44 * T ? P.x - 160 : P.x + 160, 40, 43 * T), 16 * T, ['veloz', 'acorazado', 'explosivo', 'llamador'][(m + this.room.mem.n) % 4])); for (const e of this.ents) if (e.foe) e.awake = true; }
};
function dibujaMem(g, e) {
  if (e.k === 'sombra') { const H = HOMBRES[e.m], f = frame(['v_oldman', 'v_bearded', 'v_hatman'][e.m % 3], 'idle', G.t / 100 % 1), h = e.hecho; drawFrame(g, f, e.x, e.y + 1, G.pl.x < e.x ? -1 : 1, h ? null : '#17101c', h ? 1 : .82); if (!h && G.t % 7 === 0) G.part(e.x + (Math.random() - .5) * 18, e.y - Math.random() * 38, 0, -.5, 40, '#eadfe4', 0); }
  if (e.k === 'vela') { PINTA_COSA(g, 'candelabro', e.x, e.y); if (e.on && G.t % 4 === 0) G.part(e.x + (Math.random() - .5) * 12, e.y - 34, 0, -.7, 22, '#ffb545', 0); else if (!e.on) { g.globalAlpha = .5; g.fillStyle = '#0a060d'; g.fillRect(e.x - 14, e.y - 44, 28, 14); g.globalAlpha = 1; } }
  if (e.k === 'llavin' || e.k === 'recuerdo' || e.k === 'nombre') { if (e.off) return; const y = e.y + Math.sin(G.t * .05) * 2; g.drawImage(icono({ llavin: 'llave', recuerdo: 'culpa', nombre: 'velo' }[e.k]), snap(e.x - 8.5), snap(y - 30), 17, 17); if (G.t % 6 === 0) G.part(e.x + (Math.random() - .5) * 20, y - 14, 0, -.5, 34, '#f4cd6c', 0); }
}
const PINTA_COSA = (g, n, x, y) => { const [f, a, b, w, h] = COSAS[n]; pinta(g, f, a, b, w, h, snap(x - w / 2), snap(y - h), w, h); };

ROOMS.m11_j.nivel = 7.5; ROOMS.m12_1_1.e = ROOMS.m12_1_1.e.filter(e => e[0] !== 'jarra' || e[1] < 118);
// ───── Menús de los trece nombres
const cuantos = q => Object.values(G.S.nom || {}).filter(v => v === q).length, conNombre = s => String(s).replace(/\{N\}/g, G.S.nombre || 'plañidera');
const epilogo = () => { const S = G.S, L = HOMBRES.slice(1).filter((_, i) => S.nom?.[i + 1]).map(h => h.e), o = []; for (let i = 0; i < L.length; i += 3) o.push(L.slice(i, i + 3).join(' ')); const v = cuantos('v'), c = cuantos('c'); if (L.length) o.push(v > c + 3 ? 'Les dijiste la verdad. En Salmuera se habla de ti con respeto y nadie te invita a cenar.' : c > v + 3 ? 'Les diste consuelo. Alguno lo sabía. Ninguno te lo ha echado en cara.' : 'A unos les dijiste la verdad y a otros no. Tú sabrás a quién. Ellos también.', 'La niña de la sal ha dejado en tu puerta un caminito blanco. Nueve montones. Al final hay un papel con un nombre escrito muchas veces, hasta que le ha salido bien: {N}.'); return o; };
const ponCara = m => { const c = mkCanvas(432, 500); c.getContext('2d').drawImage(retrato('cap' + m), 0, 0); $('#menu .caja').before(c); };
const UIN = {
  recuerdo(m) {
    const S = G.S, H = HOMBRES[m], [pt, pd] = PENAS[H.pe], fin = S.nom?.[m]; if (fin) return this.talk(H.n, [H.e], null, 'cap' + m);
    const ir = n => () => { this.close(); G.fade(() => G.enter(`m${m}_${n}_0`, 6, ROOMS[`m${m}_${n}_0`].ent, 1)); }, ns = [0, 1, 2].filter(n => !n || S.seen[`m${m}_${n}_0`]).reverse();
    this.menu({ cls: 'cara', after: () => ponCara(m), title: 'Hombre sin nombre', sub: `${esc_(H.p)}<br><b>Peso ${m} de 13 · ${esc_(pt)}.</b> ${esc_(pd)}`, back: () => this.close(), items: [...ns.map(n => ({ t: `Entrar en su ${n === 2 ? 'última hora' : DIAS[n].toLowerCase()}`, d: n ? null : 'Su última semana sigue dentro. En la pausa puedes salir cuando quieras.', f: ir(n) })), { t: 'Ahora no', f: () => this.close() }] });
  },
  nombrar(m) {
    const S = G.S, H = HOMBRES[m], fin = q => () => { (S.nom ||= {})[m] = q; Snd.fx('bell'); const k = nombres(); G.pl.reset(); if (k === 13) logro('nombres'); this.slides([`${H.n}. Lo dices en voz alta y deja de ser una sombra.`, H.q[q === 'v' ? 0 : 1], ...(HILO[k] || []), ...(k === 13 ? ['Trece nombres.', 'Al otro lado del zarzal, la encina ha dejado de moverse. Ya sabe que vas, {N}. Y sabe que ahora puedes llamarlos.'] : [])], () => { const [r, x, y] = H.en; G.fade(() => { G.enter(r, x, y, 1); S.room = r; S.x = x; S.y = y; UI.save(); }); UI.toast(`${k} de 13 nombres`); }, 'relato', [{ cara: 'cap' + m, de: [.42, .5, 1], a: [.55, .5, 1.12], son: 'bell' }, { q: 'f_' + G.room.zone, de: [.4, .5, 1.5], a: [.6, .45, 1.1], fx: 'humo ceniza', act: [{ sk: 'v_oldman', x: .55, y: .97, z: 2.3, an: 'walk', vx: 9, al: .75 }, tu({ x: .2, y: .98, z: 2.2 })] }, ...(HILO[k] ? GUION['hilo' + k]() : []), ...(k === 13 ? GUION.trece() : [])]); };
    this.menu({ cls: 'cara', after: () => ponCara(m), title: `¿Qué le dices a ${H.n.split(/[ ,]/)[0]}?`, sub: H.cl?.[S.voto] ? `«${esc_(H.cl[S.voto])}»` : 'Te mira. Espera que digas algo.', items: [{ t: 'La verdad', d: 'Hieres un 3 % más, para siempre.', f: fin('v') }, { t: 'Un consuelo', d: 'Ganas 6 de vida máxima, para siempre.', f: fin('c') }] });
  },
  nombres(back, i) { const S = G.S; this.menu({ title: 'Los trece nombres', sub: 'Cada sombra espera en una zona de Salmuera. Sin los trece, la encina no se abre.', i, back, items: [...HOMBRES.slice(1).map((H, j) => { const m = j + 1, v = S.nom?.[m]; return { t: v ? H.n : 'Hombre sin nombre', q: v ? { v: 'Verdad', c: 'Consuelo' }[v] : `Peso ${m}`, d: v ? H.e : S.seen[H.en[0]] ? `Espera en ${ROOMS[H.en[0]].name}.` : 'Aún no has pasado por donde espera.', off: !v, f: () => this.talk(H.n, [H.p, ...H.r.map(r => r[1]), H.q[v === 'v' ? 0 : 1], H.e], back) }; }), { t: 'Volver', f: back }] }); },
  bautizo(f) { this.open('<div class="caja"><h1>¿Cómo te llamas?</h1><p>Salmuera te llamará así. Si lo dejas vacío, solo te dirán plañidera.</p><input id="nom" maxlength="16" autocomplete="off" spellcheck="false" aria-label="Tu nombre"><p><button class="sig">Seguir</button></p></div>'); this.items = null; this.adv = null; const e = $('#nom'), go = () => f(e.value.trim()); e.onkeydown = k => { k.stopPropagation(); if (k.key === 'Enter') { k.preventDefault(); go(); } }; $('.sig').onclick = go; e.focus(); },
  salir() { const M = G.room.mem, [r, x, y] = HOMBRES[M.m].en; this.close(); UI.boss(null); G.fade(() => { G.enter(r, x, y, 1); G.S.room = r; G.S.x = x; G.S.y = y; UI.save(); }); }
};
