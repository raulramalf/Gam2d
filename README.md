# Duelo: la última plañidera

Videojuego de acción y exploración 2D (metroidvania con combate exigente) hecho en JavaScript y Canvas, sin motor. Los personajes, escenarios e iconos son de artistas con licencia libre, y los fondos, retratos y cinemáticas son cuadros en dominio público (`img/CREDITOS.txt`); la música y los efectos de sonido se generan por código.

## Jugar

Abre `index.html` en el navegador. No hay que instalar ni compilar nada.

| Acción | Teclado | Mando |
| --- | --- | --- |
| Moverse | A D o flechas | Cruceta o stick |
| Saltar | Espacio, Z | A |
| Atacar (tres golpes) | J, X | X |
| Tajo cargado (rompe guardias) | Mantener J y soltar | Mantener X y soltar |
| Parar un golpe | K, V | L1, R1 |
| Rodar; en el aire, volar (con la Cola de novia) | L, C, Mayús | B, R2 |
| Plegaria | U, B | L3, R3 |
| Curar | Q, F | L2 |
| Hablar, recoger, rematar | E | Y |
| Mapa y pausa | M, Esc | Select, Start |

En móvil aparecen controles táctiles. Hay tres partidas, que se guardan en el navegador. Las teclas, el volumen, el temblor y la dificultad se cambian en las opciones.

## Clases

Al empezar (y después, en los velatorios, si consigues el recibo del Acreedor) eliges quién pelea:

| Clase | Estilo | Tajo cargado | Plegaria |
| --- | --- | --- | --- |
| **Doncella** (inicial) | Cuchillos y baile; hiere a los dos lados | Gira hiriendo alrededor | Cinco cuchillos |
| **Plañidera** | Espada equilibrada | Media luna que vuela | Saeta |
| **Penitente** | Lenta y dura; los golpes flojos no la frenan | Abre la tierra a los dos lados | Corona de espinas |
| **Ermitaño** | Puños y fuego frío; el duelo se recupera solo | Tres llamaradas | Abanico de saetas |
| **Jornalero** | Muy rápido; cada corte devuelve vida | Cuatro cortes seguidos | Hoz que vuelve |
| **Lancero** | Pica larga, en línea estrecha | Embestida que atraviesa | Lluvia de picas |

La historia tiene dos actos, veintiún jefes (ocho grandes y los trece ahorcados), catorce cartas repartidas por el mapa y tres finales. Cada ahorcado guarda un recuerdo de 18 salas con su regla, su jefe y una decisión; hacen falta los trece nombres para abrir la encina final. La duración prevista es de unas 25 horas, calculada por número de salas y sin comprobar con jugadores.

Hay cinemáticas en el prólogo, el segundo acto, los jefes, cada nombre y los finales. «Seguir» avanza y Esc las salta.

Rodar justo cuando te van a dar cuenta como esquiva perfecta: ralentiza el tiempo y da duelo. En Opciones, «Ver cajas de golpe» enseña dónde pega y dónde recibe cada uno.

## Arte de terceros

Todo el arte es de terceros: ansimuz, LuizMelo, Ti Mi, Redshrike, SoloDeveloping, gilgaphoenixignis, 7Soul, Cethiel, los pintores del Met y otros. Autores, licencias y enlaces en `img/CREDITOS.txt`; al redistribuir el juego hay que conservar ese archivo.

## Código

| Archivo | Contenido |
| --- | --- |
| `js/px.js` | Utilidades comunes |
| `js/hojas.js` | Medidas de cada hoja de sprites (generado) |
| `js/arte.js` | Imágenes, animaciones, fondos con paralaje, suelos, atrezo y retratos |
| `js/world.js` | Mapa: salas, enemigos, objetos y salidas |
| `js/entities.js` | Física, protagonista, enemigos, jefes y proyectiles |
| `js/acto2.js` | Segundo acto: jefes, voces, cartas, tajos cargados y plegarias |
| `js/nombres.js` | Los trece recuerdos: salas, reglas, jefes y decisiones |
| `js/cine.js` | Cinemáticas: planos, cámara y guiones |
| `js/pintura.js` | Acabado de imagen: enfoque, color, grano y resolución automática |
| `js/imagenes.js` | Dibujos empaquetados (generado por `herramientas/empaqueta.py`) |
| `js/audio.js` | Música y efectos sintetizados |
| `js/game.js` | Bucle, cámara, iluminación y progreso |
| `js/progreso.js` | Opciones, dificultad, logros, libro de difuntos y romería |
| `js/ui.js` | Diálogos y menús principales |
| `js/menus.js` | Partidas, opciones, teclas, libro, tienda y romería |
| `js/inicio.js` | Entrada y arranque |

Para añadir una sala, copia una entrada de `ROOMS` en `js/world.js` y ejecuta `node pruebas/recorrido.js`, que recorre cada sala con el salto real y con uno más torpe y comprueba que todo se puede alcanzar. `pruebas/sistemas.js` y `pruebas/partida.js` comprueban el combate, los menús y una partida completa.

Tipografías Grenze y Grenze Gotisch, con licencia SIL Open Font (`fonts/OFL.txt`).

`node pruebas/combate.js` comprueba que cada golpe llega hasta donde llega el dibujo y que los botones adelantados no se pierden.

Tipografía Special Elite, con licencia Apache 2.0.

`node pruebas/nombres.js` comprueba los trece recuerdos y `node pruebas/recorrido.js recuerdos 0/4` recorre sus salas por partes. Si cambias algo en `img/`, ejecuta `python3 herramientas/alisa.py` y después `python3 herramientas/empaqueta.py`.
