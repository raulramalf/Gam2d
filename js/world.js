// Mapa: medidas en casillas de 16 px. s sólidos, o plataformas, l escaleras, k pinchos, f suelo quebradizo,
// agua: fila a partir de la cual el suelo es un espejo.
// e entidades [tipo, x, y, extra]; x salidas [x, y, ancho, alto, sala, x destino, y destino, mirada]; d atrezo.
const ROOMS = {
  camino: { name: 'Camino de las Salinas', zone: 'pueblo', w: 84, h: 18, gx: 0, gy: 20,
    s: [[0, 0, 1, 2], [0, 6, 1, 12], [1, 6, 2, 2], [0, 15, 23, 3], [23, 17, 3, 1], [26, 15, 58, 3], [33, 13, 3, 2], [36, 11, 4, 4], [57, 13, 4, 2]], o: [[4, 11, 3], [43, 12, 3], [48, 10, 4]], k: [[23, 16, 3]],
    d: [['sal', 4, 15, 50], ['sal', 7, 15, 30], ['cruz', 10, 15], ['cipres', 14, 15, 120], ['cipres', 17, 15, 90], ['tumba', 20, 15, 1], ['farol', 29, 15], ['tumba', 41.5, 15, 0], ['tumba', 44, 15, 1], ['cipres', 47, 15, 130], ['reja', 49, 15, 100], ['farol', 56, 15], ['virgen', 64, 15], ['cipres', 67, 15, 110], ['cipres', 70, 15, 140], ['tumba', 72.5, 15, 0], ['velas', 66, 15, 5], ['cruz', 78, 15, 1.2]],
    e: [['cirial', 46, 15], ['flag', 63, 15], ['cirial', 72, 15], ['alma', 50, 10, 60], ['npc', 11.5, 15, 'nina']],
    hints: [[1, 9, 'mover'], [12, 22, 'saltar'], [37, 45, 'atacar'], [52, 60, 'parar'], [66, 76, 'cargar']],
    x: [[83, 11, 1, 4, 'plaza', 2, 20, 1], [0, 2, 1, 4, 'salinas', 107, 15, -1]] },
  salinas: { name: 'Espejo de Salmuera', zone: 'salinas', w: 110, h: 20, gx: -110, gy: 18, agua: 15,
    s: [[0, 0, 1, 11], [0, 15, 110, 5], [109, 0, 1, 11], [80, 13, 5, 2], [62, 12, 5, 3], [44, 13, 4, 2], [28, 11, 4, 4]], o: [[86, 10, 4], [74, 10, 4], [68, 9, 4], [54, 9, 4], [48, 10, 3], [36, 8, 5], [19, 8, 4], [2, 12, 3]], k: [[70, 14, 4], [50, 14, 4], [34, 14, 3], [13, 14, 4]],
    d: [['molino', 97, 15], ['barca', 88, 15], ['sal', 103, 15, 60], ['velatorio', 104, 15], ['poste', 91, 15, 70], ['cristales', 78, 15], ['sal', 74, 15, 80], ['poste', 66, 15, 60], ['molino', 58, 15], ['cristales', 48.6, 15, 6], ['sal', 40, 15, 90], ['barca', 38, 15], ['cruz', 26, 15, 1.3], ['poste', 22, 15, 80], ['cristales', 18, 15, 7], ['molino', 9, 15], ['sal', 4, 15, 50]],
    e: [['velatorio', 104, 15], ['npc', 94, 15, 'casilda'], ['galgo', 78, 15], ['salinero', 64, 12], ['galgo', 56, 15], ['tambor', 46, 13], ['quer', 52, 6], ['salinero', 38, 15], ['galgo', 24, 15], ['galgo', 20, 15], ['item', 38, 8, 'cuenta:espejo'], ['item', 21, 8, 'dolor'], ['alma', 70, 9, 160], ['alma', 5, 15, 160]],
    x: [[109, 11, 1, 4, 'camino', 2, 6, 1], [0, 11, 1, 4, 'aljibe', 81, 24, -1]] },
  aljibe: { name: 'Aljibe de los Arcos', zone: 'aljibe', w: 84, h: 29, gx: -194, gy: 14, agua: 24,
    s: [[0, 0, 84, 2], [0, 0, 1, 20], [0, 24, 84, 5], [83, 0, 1, 20], [70, 20, 4, 4], [58, 17, 6, 2], [44, 21, 5, 3], [40, 14, 6, 2], [22, 18, 6, 2], [12, 21, 4, 3], [4, 11, 8, 2]], o: [[65, 18, 3], [52, 15, 4], [47, 12, 3], [33, 16, 5], [29, 20, 3], [16, 15, 4], [54, 21, 3]], k: [[60, 23, 7], [32, 23, 8], [17, 23, 4]],
    d: [['arcada', 78, 24], ['lampara', 66, 9, 110], ['arcada', 54, 24], ['lampara', 50, 7, 80], ['lampara', 37, 9, 110], ['arcada', 27, 24], ['lampara', 19, 8, 90], ['arcada', 6, 24], ['cristales', 73, 20, 4], ['cristales', 61, 17, 5], ['cristales', 46, 21, 4], ['cristales', 9, 11, 5], ['velatorio', 8, 24], ['velas', 43, 14, 5], ['pendon', 60, 2, 60], ['pendon', 30, 2, 60]],
    e: [['velatorio', 8, 24], ['salinero', 72, 20], ['tambor', 61, 17], ['galgo', 51, 24], ['beata', 43, 14], ['galgo', 26, 24], ['salinero', 25, 18], ['quer', 34, 10], ['tambor', 14, 21], ['item', 6, 11, 'cirio'], ['item', 35, 16, 'campanilla'], ['item', 41, 14, 'cuenta:clavo'], ['alma', 53, 15, 180], ['alma', 24, 18, 180]],
    x: [[83, 20, 1, 4, 'salinas', 2, 15, 1], [0, 20, 1, 4, 'boda', 33, 15, -1]] },
  boda: { name: 'La Alberca de la Novia', zone: 'aljibe', w: 36, h: 20, gx: -230, gy: 18, agua: 15,
    s: [[0, 0, 36, 2], [0, 0, 1, 20], [0, 15, 36, 5], [35, 0, 1, 11]], d: [['arcada', 6, 15, 44], ['arcada', 18, 15, 48], ['arcada', 30, 15, 44], ['lampara', 12, 6, 64], ['lampara', 24, 6, 64], ['cristales', 2.5, 15, 4]],
    e: [['jefe', 10, 15, 'novia'], ['item', 14, 15, 'vuelo', 'novia'], ['item', 21, 15, 'sello', 'novia']], boss: { gate: [[35, 11, 1, 4]], key: 'novia', trig: 29, izq: 1 }, x: [[35, 11, 1, 4, 'aljibe', 2, 24, 1]] },
  plaza: { name: 'Plaza de Salmuera', zone: 'pueblo', w: 76, h: 24, gx: 84, gy: 15,
    s: [[0, 0, 1, 16], [0, 20, 36, 4], [38, 20, 38, 4], [75, 0, 1, 16]], o: [[36, 20, 2], [2, 16, 3], [7, 13, 5], [14, 8, 6]], l: [[36, 20, 4], [37, 20, 4]],
    d: [['casa', 1.5, 20, 100, 110, 1], ['casa', 9, 20, 120, 150, 2], ['velatorio', 21, 20], ['farol', 25, 20], ['tumba', 28, 20, 0], ['tumba', 30, 20, 1], ['tumba', 32, 20, 0], ['reja', 27, 20, 90], ['pozo', 37, 20], ['farol', 43, 20], ['fachada', 54, 20], ['casa', 64, 20, 110, 120, 3], ['farol', 73, 20]],
    e: [['velatorio', 21, 20], ['npc', 30, 20, 'eusebio'], ['item', 17, 8, 'dolor'], ['puerta', 54, 20, 'nave', 4, 22, 'llave']],
    x: [[0, 16, 1, 4, 'camino', 81, 15, -1], [75, 16, 1, 4, 'calle', 2, 22, 1], [36, 23, 2, 1, 'osario', 38, 3, 1]] },
  calle: { name: 'Calle de la Amargura', zone: 'pueblo', w: 92, h: 26, gx: 160, gy: 13,
    s: [[0, 0, 1, 18], [0, 22, 30, 4], [30, 24, 5, 2], [35, 22, 57, 4], [14, 18, 9, 4], [23, 15, 5, 7], [40, 19, 3, 3], [43, 16, 9, 6], [60, 17, 8, 5], [68, 13, 7, 9], [91, 0, 1, 18]], o: [[9, 19, 3], [30, 16, 2], [33, 14, 4], [38, 13, 3], [54, 16, 4], [57, 11, 4], [65, 15, 3], [63, 8, 4], [76, 16, 3], [76, 19, 3]], k: [[30, 23, 5]],
    d: [['casa', 1.5, 22, 110, 130, 5], ['casa', 14.2, 18, 126, 110, 2], ['farol', 12, 22], ['casa', 23.2, 15, 74, 90, 7], ['velas', 32, 14, 4], ['casa', 43.5, 16, 130, 100, 9], ['farol', 38, 22], ['pendon', 56, 12], ['casa', 60.3, 17, 118, 90, 4], ['casa', 68.4, 13, 100, 80, 6], ['farol', 81, 22], ['virgen', 85, 22], ['velas', 88, 22, 6], ['cruz', 78.5, 22]],
    e: [['cirial', 18, 18], ['quer', 32, 11], ['flag', 38, 22], ['beata', 47, 16], ['flag', 56, 22], ['cirial', 64, 17], ['quer', 60, 9], ['costal', 81, 22], ['item', 65, 8, 'cuenta:diente'], ['item', 88, 22, 'cuenta:mecha'], ['alma', 25, 15, 80], ['alma', 71, 13, 120]],
    x: [[0, 18, 1, 4, 'plaza', 73, 20, -1], [91, 18, 1, 4, 'ermita', 2, 15, 1]] },
  ermita: { name: 'Ermita de los Puñales', zone: 'colegiata', w: 34, h: 18, gx: 252, gy: 20,
    s: [[0, 0, 1, 11], [0, 15, 34, 3], [33, 0, 1, 11]], wall: [], d: [['altar', 26, 15], ['columna', 4, 15, 240], ['columna', 12, 15, 240], ['columna', 20, 15, 240], ['columna', 31, 15, 240], ['pendon', 8, 2, 70], ['pendon', 16, 2, 70], ['velas', 8, 15, 6], ['velas', 16, 15, 7]],
    e: [['jefe', 24, 15, 'madre'], ['item', 26, 15, 'tacon', 'madre']], boss: { gate: [[0, 11, 1, 4], [33, 11, 1, 4]], key: 'madre', trig: 7 },
    x: [[0, 11, 1, 4, 'calle', 89, 22, -1], [33, 11, 1, 4, 'camposanto', 2, 15, 1]] },
  camposanto: { name: 'Camposanto Viejo', zone: 'camposanto', w: 96, h: 20, gx: 286, gy: 18,
    s: [[0, 0, 1, 11], [0, 15, 26, 5], [26, 17, 5, 3], [31, 15, 30, 5], [61, 17, 6, 3], [67, 15, 29, 5], [95, 0, 1, 11], [14, 12, 5, 3], [40, 12, 7, 3], [47, 9, 5, 6], [74, 12, 6, 3], [80, 9, 4, 6]], o: [[20, 9, 4], [35, 11, 3], [55, 11, 4], [61, 10, 4], [68, 11, 3], [27, 8, 5], [86, 11, 3]], k: [[26, 16, 5], [61, 16, 6]],
    d: [['cosa', 9, 15, 'arbol'], ['cosa', 16.5, 12, 'parca'], ['cosa', 3.5, 15, 'losa'], ['cosa', 12.4, 15, 'cruzG'], ['cosa', 23, 15, 'cruces'], ['velatorio', 6, 15], ['cosa', 33, 15, 'columnaG'], ['cosa', 38, 15, 'arbol2'], ['cosa', 43, 12, 'losa2'], ['cosa', 45, 12, 'losa3'], ['cosa', 49.5, 9, 'parca'], ['cosa', 56, 15, 'arbolazo'], ['cosa', 53.4, 15, 'losa'], ['cosa', 59.5, 15, 'mata'], ['cosa', 69, 15, 'columnaG'], ['cosa', 72, 15, 'cruzG'], ['cosa', 77, 12, 'cruces'], ['cosa', 82, 9, 'losa2'], ['cosa', 88, 15, 'arbol'], ['cosa', 92.5, 15, 'losa3'], ['velas', 5, 15, 4]],
    e: [['velatorio', 6, 15], ['huesudo', 16, 12], ['huesudo', 23, 15], ['anima', 29, 6], ['gata', 36, 15], ['huesudo', 43, 12], ['anima', 52, 6], ['yegua', 56, 15], ['huesudo', 71, 15], ['huesudo', 77, 12], ['gata', 88, 15], ['alma', 29, 8, 170], ['alma', 82, 9, 170], ['item', 63, 10, 'cirio'], ['jarra', 21, 15], ['jarra', 34, 15], ['jarra', 48, 9], ['jarra', 73, 15], ['jarra', 90, 15]],
    x: [[0, 11, 1, 4, 'ermita', 31, 15, -1], [95, 11, 1, 4, 'convento', 2, 22, 1]] },
  convento: { name: 'Claustro Tapiado', zone: 'convento', w: 84, h: 26, gx: 382, gy: 12,
    s: [[0, 0, 84, 2], [0, 0, 1, 18], [0, 22, 84, 4], [83, 0, 1, 18], [12, 19, 6, 3], [18, 16, 6, 6], [30, 13, 8, 2], [46, 17, 6, 5], [52, 13, 5, 2], [64, 19, 5, 3], [69, 16, 7, 6]], o: [[25, 14, 4], [26, 18, 3], [39, 15, 4], [43, 19, 3], [42, 9, 5], [34, 8, 4], [58, 12, 4], [63, 9, 4], [59, 17, 4], [71, 10, 4], [66, 14, 3], [78, 19, 3]], k: [[38, 21, 5], [56, 21, 5]],
    d: [['cosa', 9, 22, 'pilar'], ['cosa', 28, 22, 'pilar'], ['cosa', 55, 22, 'pilar'], ['cosa', 79, 22, 'pilar'], ['velatorio', 5, 22], ['cosa', 15, 19, 'baranda'], ['cosa', 34, 13, 'baranda'], ['cosa', 72.5, 16, 'baranda'], ['cosa', 21, 16, 'nicho2'], ['cosa', 49, 17, 'nicho2'], ['cosa', 54.5, 13, 'nicho2'], ['cosa', 33, 22, 'puertaG'], ['cosa', 62, 22, 'puertaG'], ['velas', 36, 13, 4], ['velas', 50, 17, 5]],
    e: [['velatorio', 5, 22], ['hereje', 21, 16], ['ardido', 27, 22], ['ardido', 32, 22], ['hereje', 34, 13], ['anima', 44, 12], ['huesudo', 45, 22], ['hereje', 54, 13], ['ardido', 61, 22], ['yegua', 76, 22], ['hereje', 72, 16], ['alma', 35.5, 8, 200], ['alma', 73, 10, 200], ['item', 44, 9, 'cuenta:tizon'], ['item', 65, 9, 'dolor'], ['jarra', 13, 19], ['jarra', 24.6, 22], ['jarra', 31, 13], ['jarra', 47, 17], ['jarra', 66, 19], ['jarra', 81, 22]],
    x: [[0, 18, 1, 4, 'camposanto', 93, 15, -1], [83, 18, 1, 4, 'capilla', 2, 15, 1]] },
  capilla: { name: 'Sala de las Deudas', zone: 'convento', w: 38, h: 20, gx: 466, gy: 14,
    s: [[0, 0, 38, 2], [0, 0, 1, 11], [0, 15, 38, 5], [37, 0, 1, 20]], d: [['cosa', 8, 15, 'pilar'], ['cosa', 19, 15, 'pilar'], ['cosa', 30, 15, 'pilar']],
    e: [['jefe', 26, 15, 'demonio'], ['item', 24, 15, 'votos', 'demonio'], ['item', 29, 15, 'dolor', 'demonio']], boss: { gate: [[0, 11, 1, 4]], key: 'demonio', trig: 8 }, x: [[0, 11, 1, 4, 'convento', 81, 22, -1]] },
  osario: { name: 'El Osario', zone: 'osario', w: 84, h: 36, gx: 82, gy: 39,
    s: [[0, 0, 37, 2], [40, 0, 44, 2], [0, 0, 2, 36], [82, 0, 2, 28], [2, 32, 28, 4], [30, 34, 6, 2], [36, 32, 48, 4], [26, 13, 20, 2], [2, 18, 14, 2], [20, 22, 10, 2], [52, 17, 14, 2], [70, 13, 12, 2], [70, 23, 12, 2], [44, 26, 12, 2], [36, 29, 4, 3], [12, 27, 6, 5], [66, 28, 3, 4], [2, 9, 9, 2]],
    o: [[37, 5, 3], [48, 16, 3], [17, 19, 3], [31, 21, 3], [36, 24, 4], [40, 27, 3], [59, 25, 3], [64, 21, 3], [67, 15, 3], [13, 14, 3], [21, 30, 3]], l: [[38, 0, 13]], k: [[30, 33, 6]], f: [[52, 32, 4, 2]],
    s2: [[52, 34, 1, 0]],
    d: [['nicho', 29, 13], ['nicho', 43, 13], ['velas', 33, 13, 5], ['jaula', 48, 9, 110], ['huesos', 8, 18, 9], ['nicho', 5, 18], ['nicho', 23, 22], ['nicho', 27, 22], ['velas', 25, 22, 4], ['huesos', 57, 17, 10], ['nicho', 55, 17], ['nicho', 62, 17], ['velas', 74, 13, 6], ['huesos', 79, 13, 9], ['nicho', 77, 23], ['nicho', 73, 23], ['arco', 48, 26, 50, 70], ['velas', 53, 26, 5], ['huesos', 24, 32, 12], ['nicho', 6, 32], ['nicho', 9, 32], ['velatorio', 44, 32], ['arco', 59, 32, 60, 60], ['huesos', 63, 32, 9], ['nicho', 73, 32], ['nicho', 77, 32], ['velas', 80, 32, 5], ['jaula', 14, 8, 90], ['jaula', 61, 8, 90], ['huesos', 5, 9, 7]],
    e: [['velatorio', 44, 32], ['exhu', 30, 13], ['exhu', 58, 17], ['beata', 77, 13], ['exhu', 8, 18], ['quer', 20, 16], ['exhu', 26, 22], ['exhu', 76, 23], ['costal', 22, 32], ['quer', 55, 22], ['exhu', 62, 32], ['beata', 74, 32], ['item', 5, 9, 'cuenta:acacia'], ['item', 80, 23, 'cirio'], ['alma', 5, 18, 120], ['alma', 5, 32, 150]],
    x: [[38, 0, 1, 1, 'plaza', 39.5, 20, 1], [83, 28, 1, 4, 'cripta', 2, 15, 1], [52, 35, 4, 1, 'luto', 6, 4, 1]] },
  cripta: { name: 'Cripta del Cargador', zone: 'osario', w: 66, h: 18, gx: 166, gy: 56,
    s: [[0, 0, 66, 2], [0, 0, 1, 11], [0, 15, 9, 3], [9, 17, 18, 1], [27, 15, 39, 3], [65, 0, 1, 18], [14, 11, 2, 6], [20, 11, 2, 6], [27, 9, 4, 6]], o: [[32, 12, 3]], k: [[9, 16, 5], [16, 16, 4], [22, 16, 5]],
    d: [['nicho', 4, 15], ['velas', 7, 15, 4], ['velas', 29, 9, 5], ['columna', 35, 15, 208], ['columna', 43, 15, 208], ['columna', 51, 15, 208], ['columna', 59, 15, 208], ['nicho', 39, 15], ['nicho', 47, 15], ['nicho', 55, 15], ['huesos', 41, 15, 9], ['huesos', 57, 15, 9], ['jaula', 18, 6, 64], ['jaula', 47, 6, 64], ['virgen', 62, 15]],
    e: [['quer', 18, 7], ['jefe', 52, 15, 'cargador'], ['item', 60, 15, 'llave', 'cargador'], ['item', 62.6, 15, 'estocada', 'cargador']], boss: { gate: [[31, 2, 1, 13]], key: 'cargador', trig: 37 },
    x: [[0, 11, 1, 4, 'osario', 80, 32, -1]] },
  luto: { name: 'Capilla del Luto', zone: 'osario', w: 32, h: 18, gx: 118, gy: 76,
    s: [[0, 0, 4, 2], [8, 0, 24, 2], [0, 0, 1, 18], [0, 15, 32, 3], [31, 0, 1, 18]], o: [[2, 12, 3], [6, 9, 3], [3, 6, 3], [5, 3, 3]],
    d: [['altar', 24, 15], ['columna', 12, 15, 208], ['columna', 18, 15, 208], ['velas', 15, 15, 8], ['velas', 9, 15, 5], ['huesos', 29, 15, 7]],
    e: [['npc', 16, 15, 'madreluto'], ['item', 24, 15, 'velo'], ['item', 29, 15, 'cuenta:hueso']],
    x: [[4, 0, 4, 1, 'osario', 50, 32, -1]] },
  nave: { name: 'Nave de los Cirios', zone: 'colegiata', w: 96, h: 26, gx: 138, gy: -12,
    s: [[0, 0, 1, 26], [0, 22, 34, 4], [34, 24, 8, 2], [42, 22, 54, 4], [18, 18, 5, 4], [26, 14, 4, 2], [54, 16, 6, 6], [60, 10, 4, 12], [76, 17, 5, 5], [95, 0, 1, 18], [90, 10, 5, 2]], o: [[57, 13, 3], [12, 19, 3], [23, 16, 3], [32, 13, 3], [37, 11, 4], [43, 13, 4], [49, 19, 3], [64, 13, 4], [70, 10, 5], [78, 12, 4], [84, 10, 4], [71, 19, 3]], k: [[34, 23, 8]],
    d: [['puerta', 4, 22], ['velatorio', 9, 22], ['columna', 14, 22, 352], ['columna', 24, 22, 352], ['columna', 33, 22, 352], ['columna', 47, 22, 352], ['columna', 67, 22, 352], ['columna', 84, 22, 352], ['arana', 20, 8, 128], ['arana', 38, 5, 80], ['arana', 57, 8, 128], ['arana', 73, 4, 64], ['arana', 88, 5, 80], ['pendon', 10, 5, 90], ['pendon', 28, 3, 90], ['pendon', 52, 5, 90], ['pendon', 80, 3, 90], ['banco', 27, 22], ['banco', 31, 22], ['banco', 45, 22], ['banco', 51, 22], ['velas', 20, 18, 6], ['velas', 57, 16, 7], ['virgen', 62, 10], ['velas', 78, 17, 5], ['altar', 89, 22], ['velas', 74, 22, 6]],
    e: [['velatorio', 9, 22], ['npc', 6.5, 22, 'remedios'], ['puerta', 4, 22, 'plaza', 54, 20], ['cirial', 21, 18], ['flag', 28, 22], ['quer', 37, 8], ['cirial', 46, 22], ['beata', 57, 16], ['costal', 71, 22], ['quer', 67, 8], ['beata', 79, 17], ['cirial', 87, 22], ['flag', 84, 22], ['item', 62, 10, 'dolor'], ['item', 56, 16, 'campanilla'], ['item', 93, 10, 'cuenta:parpado'], ['alma', 27, 14, 150], ['alma', 73, 10, 150]],
    x: [[95, 18, 1, 4, 'torre', 2, 66, 1]] },
  torre: { name: 'El Campanario', zone: 'torre', w: 32, h: 70, gx: 234, gy: -56,
    s: [[0, 0, 1, 62], [0, 66, 32, 4], [31, 0, 1, 66], [10, 62, 5, 4], [19, 58, 12, 2], [1, 50, 10, 2], [17, 45, 14, 2], [1, 36, 12, 2], [20, 30, 11, 2], [1, 20, 14, 2], [17, 12, 14, 2], [1, 7, 7, 2], [12, 26, 5, 1]], wall: [[0, 0, 5, 70], [27, 0, 5, 70], [5, 60, 22, 10], [5, 44, 22, 4], [5, 28, 22, 4], [5, 10, 22, 4]],
    o: [[15, 60, 3], [13, 55, 4], [12, 48, 4], [24, 41, 4], [19, 38, 4], [14, 34, 4], [24, 25, 3], [19, 23, 3], [16, 17, 3], [22, 15, 3], [12, 10, 4], [26, 52, 3], [22, 49, 3]], l: [], k: [[23, 57, 3], [5, 35, 3], [6, 19, 3]],
    d: [['velatorio', 6, 66], ['velas', 28, 58, 4], ['pendon', 24, 60, 70], ['campana', 14, 46, 1.2], ['campana', 20, 34, 1], ['campana', 9, 17, 1.3], ['campana', 22, 21, 1.1], ['jaula', 8, 44, 70], ['velas', 4, 50, 5], ['velas', 28, 45, 5], ['velas', 3, 36, 4], ['velas', 28, 30, 5], ['velas', 3, 20, 5], ['virgen', 28, 12], ['velas', 25, 12, 5]],
    e: [['velatorio', 6, 66], ['cirial', 28, 58], ['quer', 14, 52], ['beata', 6, 50], ['quer', 20, 42], ['flag', 24, 45], ['quer', 12, 32], ['cirial', 9, 36], ['exhu', 26, 30], ['quer', 20, 26], ['costal', 11, 20], ['beata', 27, 12], ['item', 4, 7, 'cuenta:sal'], ['alma', 29, 45, 150], ['alma', 29, 30, 200], ['puerta', 20, 12, 'campana', 3, 15, 'sello']],
    x: [[0, 62, 1, 4, 'nave', 93, 22, -1]] },
  campana: { name: 'La Campana Muda', zone: 'torre', w: 40, h: 18, gx: 230, gy: -76,
    s: [[0, 0, 1, 18], [0, 15, 40, 3], [39, 0, 1, 18]], d: [['campana', 20, 6, 2.6], ['cruz', 6, 15, 1.2], ['cruz', 34, 15, 1.2], ['reja', 1.5, 15, 60], ['reja', 34.8, 15, 60], ['velas', 12, 15, 6], ['velas', 28, 15, 6]],
    e: [['jefe', 28, 15, 'campanero'], ['final', 20, 15]], boss: { gate: [], key: 'campanero', trig: 10 }, x: [] }
};
// Vasijas que se rompen y sueltan lágrimas
const JARRAS = {"camino": [[31, 15], [42, 15], [54, 15], [75, 15]], "plaza": [[13, 20], [45, 20], [70, 20]], "calle": [[17, 18], [25, 15], [45, 16], [50, 16], [62, 17], [84, 22]], "osario": [[28, 13], [44, 13], [4, 18], [22, 22], [60, 17], [77, 13], [41, 32], [70, 32], [9, 27]], "cripta": [[5, 15], [33, 15]], "nave": [[12, 22], [22, 18], [30, 22], [50, 22], [58, 16], [75, 22], [92, 22]], "torre": [[4, 66], [27, 58], [8, 50], [21, 45], [10, 36], [29, 30], [13, 20]], "salinas": [[100, 15], [82, 13], [65, 12], [60, 15], [45, 13], [30, 11], [25, 15]], "aljibe": [[76, 24], [73, 20], [59, 17], [48, 21], [42, 14], [23, 18], [10, 24]], "luto": [[11, 15], [20, 15]]};
ROOMS.plaza.hints = [[7, 20, 'alto']]; ROOMS.osario.hints = [[2, 14, 'alto']]; ROOMS.camino.hints.unshift([0, 3.5, 'muro']);
ROOMS.osario.e.push(['item', 27, 13, 'campanilla']);
for (const k in JARRAS) for (const [x, y] of JARRAS[k]) ROOMS[k].e.push(['jarra', x, y]);
ROOMS.torre.d.push(['puerta', 20, 12]);
delete ROOMS.osario.s2;
function buildRoom(id) {
  const D = ROOMS[id], R = Object.assign({ id }, D), n = R.w * R.h; R.tiles = new Uint8Array(n); R.lad = new Uint8Array(n);
  const put = (a, v, m = R.tiles) => { for (const [x, y, w = 1, h = 1] of a || []) for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (i >= 0 && j >= 0 && i < R.w && j < R.h) m[j * R.w + i] = v; };
  put(D.s, 1); put((D.o || []).map(o => [o[0], o[1], o[2], 1]), 2); put((D.k || []).map(o => [o[0], o[1], o[2], 1]), 4); put(D.f, 5); if (D.f) put(D.f.map(([x, y, w, h]) => [x, y + h, w, R.h - y - h]), 0);
  for (const [x, y, h] of D.l || []) for (let j = y; j < y + h; j++) { const q = j * R.w + x; if (R.tiles[q] === 1) R.tiles[q] = 0; R.lad[q] = 1; }
  return R;
}
