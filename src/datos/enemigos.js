// Enemigos del juego.
//
// patron: lo que hace el enemigo en cada turno, en orden. Cuando llega al
// final vuelve a empezar. Cada acción puede tener:
//   tipo    'ataque' | 'defensa'
//   valor   cuánto daño hace o cuánto escudo gana
//
// femenino: true si el nombre va con "la"/"una" (para los textos)
//
// El jugador ve siempre la próxima acción ("intención") para poder planificar.

export const ENEMIGOS = {
  lobo_gris: {
    id: 'lobo_gris',
    nombre: 'Lobo gris',
    icono: '🐺',
    vidaMax: 40,
    patron: [
      { tipo: 'ataque', valor: 7 },
      { tipo: 'ataque', valor: 9 },
      { tipo: 'defensa', valor: 5 },
    ],
  },
  troll_puente: {
    id: 'troll_puente',
    nombre: 'Troll del puente',
    icono: '👹',
    vidaMax: 80,
    patron: [
      { tipo: 'ataque', valor: 13 },
      { tipo: 'defensa', valor: 10 },
      { tipo: 'ataque', valor: 18 },
    ],
  },
  bruja_pantano: {
    id: 'bruja_pantano',
    nombre: 'Bruja del pantano',
    femenino: true,
    icono: '🧙‍♀️',
    vidaMax: 70,
    patron: [
      { tipo: 'defensa', valor: 12 },
      { tipo: 'ataque', valor: 8 },
      { tipo: 'ataque', valor: 8 },
      { tipo: 'ataque', valor: 24 },
    ],
  },
  dragon_roble: {
    id: 'dragon_roble',
    nombre: 'Dragón del roble',
    icono: '🐉',
    vidaMax: 100,
    patron: [
      { tipo: 'ataque', valor: 11 },
      { tipo: 'defensa', valor: 10 },
      { tipo: 'ataque', valor: 16 },
      { tipo: 'ataque', valor: 22 },
    ],
  },
}

// Orden de los combates de una partida, del más fácil al jefe final
export const RECORRIDO = ['lobo_gris', 'troll_puente', 'bruja_pantano', 'dragon_roble']
