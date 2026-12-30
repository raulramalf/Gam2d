# Duelo: la última plañidera

Videojuego de acción y exploración 2D (metroidvania con combate exigente) hecho desde cero en JavaScript y Canvas, sin motor ni recursos externos: el pixel art, las animaciones, la música y los efectos se generan por código.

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

## Votos

Al empezar (y después, en los velatorios, si consigues el recibo del Acreedor) eliges cómo pelea la plañidera:

- **Plañidera**: espada, equilibrada.
- **Penitente**: mandoble lento y largo; los golpes flojos no la interrumpen mientras ataca.
- **Saetera**: lanza; plegarias baratas y en abanico.
- **Tornera**: navaja muy rápida que devuelve vida.

Rodar justo cuando te van a dar cuenta como esquiva perfecta: ralentiza el tiempo y da duelo. En Opciones, «Ver cajas de golpe» enseña dónde pega y dónde recibe cada uno.

## Arte de terceros

El camposanto, el convento y sus enemigos usan los packs GothicVania de Luis Zuno (ansimuz), CC0. Detalle y enlaces en `img/CREDITOS.txt`. El resto del arte se dibuja con código.

## Código

| Archivo | Contenido |
| --- | --- |
| `js/px.js` | Rasterizador de pixel art con luz por píxel |
| `js/figuras.js` | Personajes articulados, poses, mezcla de animaciones y tela con física |
| `js/figuras-sal.js` | Figuras de las salinas y el aljibe |
| `js/retratos.js` | Retratos de diálogos y jefes |
| `js/art.js` | Fondos con paralaje, sillería y atrezo |
| `js/world.js` | Mapa: salas, enemigos, objetos y salidas |
| `js/entities.js` | Física, protagonista, enemigos, jefes y proyectiles |
| `js/audio.js` | Música y efectos sintetizados |
| `js/game.js` | Bucle, cámara, iluminación y progreso |
| `js/progreso.js` | Opciones, dificultad, logros, libro de difuntos y romería |
| `js/ui.js` | Diálogos y menús principales |
| `js/menus.js` | Partidas, opciones, teclas, libro, tienda y romería |
| `js/inicio.js` | Entrada y arranque |

Para añadir una sala, copia una entrada de `ROOMS` en `js/world.js` y ejecuta `node pruebas/recorrido.js`, que recorre cada sala con el salto real y con uno más torpe y comprueba que todo se puede alcanzar. `pruebas/sistemas.js` y `pruebas/partida.js` comprueban el combate, los menús y una partida completa.

Tipografías Grenze y Grenze Gotisch, con licencia SIL Open Font (`fonts/OFL.txt`).

`node pruebas/combate.js` comprueba que cada golpe llega hasta donde llega el dibujo y que los botones adelantados no se pierden. `js/gotica.js` carga las imágenes de `img/`.
