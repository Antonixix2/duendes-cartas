import { CARTAS, MAZO_INICIAL } from '../datos/cartas.js'
import { ENEMIGOS } from '../datos/enemigos.js'

// Crea el estado de una partida nueva. Todo el juego lee y modifica este objeto:
//
// {
//   jugador: { nombre, icono, vida, vidaMax, escudo, energia, energiaMax },
//   enemigo: { ...datos del enemigo, vida, escudo, paso },
//   mazo:     [cartas para robar],   la última del array es la de arriba
//   mano:     [cartas en la mano],
//   descarte: [cartas ya jugadas o descartadas],
//   turno:    número de turno (empieza en 0 y empezarTurno lo pone a 1),
//   fin:      null mientras se juega, 'victoria' o 'derrota' al acabar
// }
//
// Cada carta del mazo es una copia de las de CARTAS con un uid propio, para
// poder distinguir dos cartas iguales (dos "Zarpazo", por ejemplo).
export function crearEstado(idEnemigo = 'troll_puente') {
  const datosEnemigo = ENEMIGOS[idEnemigo]

  return {
    jugador: {
      nombre: 'Duende',
      icono: '🧝',
      vida: 50,
      vidaMax: 50,
      escudo: 0,
      energia: 0,
      energiaMax: 3,
    },
    enemigo: {
      ...datosEnemigo,
      vida: datosEnemigo.vidaMax,
      escudo: 0,
      paso: 0, // posición actual en su patrón de acciones
    },
    mazo: MAZO_INICIAL.map((id, i) => ({ ...CARTAS[id], uid: i + 1 })),
    mano: [],
    descarte: [],
    turno: 0,
    fin: null,
  }
}
