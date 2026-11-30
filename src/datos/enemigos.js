// Enemigos
//
// patron ataques y defensas en bucle
//   tipo    'ataque' | 'defensa'
//   valor   el daño o lo que quita
//
// femenino boleano para que diga la o una
//
// foto    retrato en public/retratos/ (si no está el archivo, se ve el icono)
//
// El jugador ve siempre la próxima acción ("intención") para poder planificar.

export const ENEMIGOS = {
  lobo_gris: {
    id: 'lobo_gris',
    nombre: 'Lobo gris',
    icono: '🐺',
    foto: 'retratos/lobo_gris.jpg',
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
    foto: 'retratos/troll_puente.jpg',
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
    foto: 'retratos/bruja_pantano.jpg',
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
    foto: 'retratos/dragon_roble.jpg',
    vidaMax: 100,
    patron: [
      { tipo: 'ataque', valor: 11 },
      { tipo: 'defensa', valor: 10 },
      { tipo: 'ataque', valor: 16 },
      { tipo: 'ataque', valor: 22 },
    ],
  },
}

// Orden de los combates izquierda a derecha
export const RECORRIDO = ['lobo_gris', 'troll_puente', 'bruja_pantano', 'dragon_roble']
