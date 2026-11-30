# Cartas de Duendes

Juego de cartas por turnos para navegador parecido a slay the spire

**Jugar:** https://antonixix2.github.io/duendes-cartas/

## Cómo se juega

- Cada turno tienes **3 de energía** y robas **5 cartas**.
- Cada carta cuesta energía: las de ataque hacen daño, las de defensa dan **escudo** (que absorbe el daño hasta tu siguiente turno) y las de habilidad tienen efectos especiales.
- El enemigo **muestra qué va a hacer** en su turno, para que puedas planificar.
- Ganas un combate si dejas al enemigo a 0 de vida. Entonces recuperas un 30 % de la vida y **eliges una carta nueva** para tu mazo (o ninguna).
- La vida se mantiene de un combate a otro. Ganas la partida si vences a los cuatro enemigos: lobo gris, troll del puente, bruja del pantano y dragón del roble.

## Hecho con

- JavaScript (módulos ES), HTML y CSS, **sin frameworks**.
- [Vite](https://vite.dev/) para el desarrollo y la compilación.
- [Vitest](https://vitest.dev/) para los tests de la lógica del combate.
- GitHub Actions y GitHub Pages para publicarlo.
- Iconos de [game-icons.net](https://game-icons.net) ([CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)), de Lorc, Delapouite y otros autores. Para añadir uno, pon su nombre en `scripts/iconos.js` y ejecuta `npm run iconos`.

## Cómo ejecutarlo

```bash
npm install
npm run dev          # el juego en http://localhost:5173
npm test             # tests de la lógica
npm run test:watch   # tests en modo vigilancia
npm run build        # versión de producción en dist/
```

## Estructura

```
src/
├── datos/
│   ├── cartas.js     Catálogo de cartas, mazo inicial y cartas de recompensa
│   └── enemigos.js   Enemigos, su patrón de acciones y el recorrido
├── logica/
│   ├── estado.js     Crea el estado de una partida y prepara cada combate
│   ├── combate.js    Reglas del combate: robar, jugar cartas, turnos…
│   └── partida.js    Encadena los combates: curación y recompensas
├── ui/
│   ├── render.js     Pinta el estado en pantalla
│   └── iconos.js     Iconos SVG que usa el juego (generado)
├── main.js           Conecta los botones con la lógica
└── estilos.css
tests/
├── combate.test.js
└── partida.test.js
```

La lógica (`src/logica`) no toca el DOM: solo modifica el objeto `estado`. La interfaz (`src/ui`) solo lo lee y lo pinta. Gracias a esa separación, el combate se puede probar con tests sin abrir el navegador.

La dificultad está ajustada simulando miles de partidas con dos jugadores automáticos. Uno que juega cartas al azar casi nunca gana (≈1 %), y uno que se defiende cuando el enemigo va a atacar y elige buenas recompensas gana alrededor del 60 %.

## Hoja de ruta

### Versión 0.1: un combate 
- [x] Barajar y robar cartas
- [x] Jugar cartas (daño, escudo, robar, energía)
- [x] Turno del enemigo según su patrón
- [x] Victoria y derrota

### Versión 0.2: una partida completa 
- [x] Cuatro combates seguidos, cada vez más difíciles
- [x] Elegir una carta nueva tras cada victoria (8 cartas de recompensa nuevas)
- [x] Más enemigos con patrones distintos
- [x] Curación entre combates y límite de 10 cartas en la mano

### Ideas para después
- [ ] Efectos con duración: veneno, fuerza, debilidad
- [ ] Guardar el récord en `localStorage`
- [ ] Sonidos y animaciones de las cartas
