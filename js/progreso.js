// Opciones, dificultad, partidas guardadas, logros y libro de difuntos.
const guarda = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }, lee = (k, d) => { try { return { ...d, ...JSON.parse(localStorage.getItem(k)) }; } catch (e) { return d; } };
const OPT = lee('duelo-opciones', { mus: 8, sfx: 8, temblor: 1, crono: 0, keys: {}, slot: 1, rush: 0 }), LOG = lee('duelo-logros', {});
const DIFS = [['Velorio', 'Recibes menos daño y los enemigos aguantan menos.', .6, .8], ['Duelo', 'La experiencia pensada para el juego.', 1, 1], ['Luto riguroso', 'Cada golpe pesa. Los enemigos aguantan más.', 1.45, 1.25]];
const dif = () => DIFS[G.S.dif ?? 1];
const LOGROS = {
  madre: ['Siete puñales', 'Alivia a la Madre.'], cargador: ['Sin losa encima', 'Haz que Lázaro suelte la carga.'], novia: ['Hasta que el agua nos separe', 'Saca del aljibe a la Novia Ahogada.'], campanero: ['Oído sordo', 'Llega a lo alto de la torre y vence a Froilán.'],
  parada: ['Acero contra acero', 'Para 25 golpes en una partida.'], jarras: ['Mala vecina', 'Rompe 40 vasijas en una partida.'], almas: ['Nadie sin llanto', 'Llora a todos los difuntos.'], cuentas: ['Rosario entero', 'Reúne todas las cuentas.'], campanillas: ['Tres toques', 'Devuelve a Eusebio sus campanillas.'],
  doble: ['El doble', 'Toca la campana.'], silencio: ['El silencio', 'Corta la soga.'], lagrima: ['La última lágrima', 'Llora con el velo puesto.'], riguroso: ['De luto riguroso', 'Termina el juego en la dificultad más alta.'], romeria: ['Romería cumplida', 'Vence a los cuatro jefes seguidos.']
};
function logro(k) { if (LOG[k] || !LOGROS[k]) return; LOG[k] = 1; guarda('duelo-logros', LOG); UI.logro(LOGROS[k][0]); }
const LIBRO = {
  cirial: ['Cirial', 'Fue monaguillo. Sigue abriendo una procesión que ya no lleva a nadie detrás.'], flag: ['Penitente', 'Prometió azotarse hasta el toque de las doce. Las doce no llegan.'], exhu: ['Exhumado', 'Lo enterraron en martes. Sale a preguntar si ya es miércoles.'], costal: ['Costalero', 'Lleva el paso solo desde que se fueron los otros treinta y cinco.'],
  beata: ['Beata de la llama', 'Encendió una vela por cada vecino. Ahora no sabe apagarlas.'], quer: ['Querubín de porcelana', 'Cayó de un retablo y aprendió a volar por rencor.'], galgo: ['Galgo ahorcado', 'Al acabar la temporada lo colgaron de un olivo. Volvió a casa, y nadie le abrió.'], salinero: ['Salinero', 'Trabajó tanto la sal que la sal lo trabajó a él. Para los golpes de frente: rómpele la guardia con un tajo cargado.'],
  tambor: ['Tamborilero', 'Su redoble pone en pie a los demás. Que sea el primero en callar.'], madre: ['Madre de los Siete Puñales', 'Cada puñal es una pena que alguien le dejó en prenda.'], cargador: ['Lázaro, el Cargador de Lápidas', 'Cincuenta losas a la espalda, una por cada vecino que no pudo enterrar.'], novia: ['Inés, la Novia Ahogada', 'La boda era un martes. El novio llegó tarde; el agua, no.'], campanero: ['Froilán, el Campanero Sordo', 'Tocó a muerto por su hijo y juró no volver a oír un nombre.']
};
const total = () => { const S = G.S, r = Object.keys(ROOMS).length, c = Object.keys(CU).length, a = [[Object.keys(S.seen).length, r], [S.almas, ALMAS], [S.cu.length, c], [['madre', 'cargador', 'novia', 'campanero'].filter(k => S.flags['j:' + k]).length, 4], [S.dolor + S.cirio, 6]]; return Math.min(100, Math.round(a.reduce((n, [v, m]) => n + Math.min(1, v / m), 0) / a.length * 100)); };
// Romería: los cuatro jefes seguidos, contra el reloj
const ROMERIA = [['ermita', 4, 15, 1], ['cripta', 33, 15, 1], ['boda', 31, 15, -1], ['campana', 4, 15, 1]];
const reloj = f => { const s = f / 60; return `${s / 60 | 0}:${String(Math.floor(s % 60)).padStart(2, '0')}`; };
