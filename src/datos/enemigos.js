// Enemigos del juego.
//
// patron: lo que hace el enemigo en cada turno, en orden. Cuando llega al
// final vuelve a empezar. Cada acción puede tener:
//   tipo    'ataque' | 'defensa'
//   valor   cuánto daño hace o cuánto escudo gana
//
// El jugador ve siempre la próxima acción ("intención") para poder planificar.

export const ENEMIGOS = {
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
}
