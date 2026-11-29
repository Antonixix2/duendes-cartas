# 🍄 Cartas de Duendes

Juego de cartas por turnos para navegador, ambientado en el mundo de mi [Clicker de Duendes](https://github.com/Antonixix2/clicker-duendes). Tu duende se enfrenta a los enemigos del bosque con un mazo de cartas que gastan energía: atacar, protegerse, robar más cartas…

**Jugar:** https://antonixix2.github.io/duendes-cartas/ *(en desarrollo)*

## Cómo se juega

- Cada turno tienes **3 de energía** y robas **5 cartas**.
- Cada carta cuesta energía: las de ataque hacen daño, las de defensa dan **escudo** (que absorbe el daño hasta tu siguiente turno) y las de habilidad tienen efectos especiales.
- El enemigo **muestra qué va a hacer** en su turno, para que puedas planificar.
- Ganas si dejas al enemigo a 0 de vida.

## Hecho con

- JavaScript (módulos ES), HTML y CSS, **sin frameworks**.
- [Vite](https://vite.dev/) para el desarrollo y la compilación.
- [Vitest](https://vitest.dev/) para los tests de la lógica del combate.
- GitHub Actions y GitHub Pages para publicarlo.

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
│   ├── cartas.js     Catálogo de cartas y mazo inicial
│   └── enemigos.js   Enemigos y su patrón de acciones
├── logica/
│   ├── estado.js     Crea el estado de una partida
│   └── combate.js    Reglas del combate: robar, jugar cartas, turnos…
├── ui/
│   └── render.js     Pinta el estado en pantalla
├── main.js           Conecta los botones con la lógica
└── estilos.css
tests/
└── combate.test.js
```

La lógica (`src/logica`) no toca el DOM: solo modifica el objeto `estado`. La interfaz (`src/ui`) solo lo lee y lo pinta. Gracias a esa separación, el combate se puede probar con tests sin abrir el navegador.

## Hoja de ruta

### Versión 0.1: un combate
- [ ] Barajar y robar cartas
- [ ] Jugar cartas (daño, escudo, robar, energía)
- [ ] Turno del enemigo según su patrón
- [ ] Victoria y derrota

### Ideas para después
- [ ] Varios combates seguidos, cada vez más difíciles
- [ ] Elegir una carta nueva tras cada victoria
- [ ] Más enemigos con patrones distintos
- [ ] Efectos con duración: veneno, fuerza, debilidad
- [ ] Guardar el récord en `localStorage`
- [ ] Sonidos y animaciones de las cartas
