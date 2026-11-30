import { CARTAS, MAZO_INICIAL } from '../datos/cartas.js'
import { ENEMIGOS, RECORRIDO } from '../datos/enemigos.js'

// Crea el estado de una partida nueva. Todo el juego lee y modifica este objeto:
//
// {
//   jugador: { nombre, icono, foto, vida, vidaMax, escudo, energia, energiaMax },
//
//   --- la partida (varios combates seguidos) ---
//   recorrido:    [ids de los enemigos, en orden],
//   ronda:        índice del combate actual en el recorrido (empieza en 0),
//   mazoCompleto: [todas las cartas del duende; crece con las recompensas],
//   siguienteUid: número para la próxima carta que se añada,
//   fase:         'combate' | 'recompensa' | 'victoria' | 'derrota',
//   recompensas:  [ids de las cartas que se ofrecen tras ganar un combate],
//
//   --- el combate actual ---
//   enemigo:  { ...datos del enemigo, vida, escudo, paso },
//   mazo:     [cartas para robar],   la última del array es la de arriba
//   mano:     [cartas en la mano],
//   descarte: [cartas ya jugadas o descartadas],
//   turno:    número de turno (empieza en 0 y empezarTurno lo pone a 1),
//   fin:      null mientras se juega el combate, 'victoria' o 'derrota' al acabar
// }
//
// Cada carta es una copia de las de CARTAS con un uid propio, para poder
// distinguir dos cartas iguales (dos "Zarpazo", por ejemplo).
export function crearPartida(recorrido = RECORRIDO) {
  const estado = {
    jugador: {
      nombre: 'Duende',
      icono: '🧝',
      foto: 'retratos/duende_cara.jpg',
      vida: 50,
      vidaMax: 50,
      escudo: 0,
      energia: 0,
      energiaMax: 3,
    },
    recorrido,
    ronda: 0,
    mazoCompleto: MAZO_INICIAL.map((id, i) => ({ ...CARTAS[id], uid: i + 1 })),
    siguienteUid: MAZO_INICIAL.length + 1,
    fase: 'combate',
    recompensas: [],
  }
  prepararCombate(estado, recorrido[0])
  return estado
}

// Deja el estado listo para un combate contra `idEnemigo`: enemigo nuevo,
// todo el mazo del duende sin barajar y la mano y el descarte vacíos.
// La vida del duende se mantiene entre combates.
export function prepararCombate(estado, idEnemigo) {
  const datosEnemigo = ENEMIGOS[idEnemigo]
  estado.enemigo = {
    ...datosEnemigo,
    vida: datosEnemigo.vidaMax,
    escudo: 0,
    paso: 0, // posicion del patron de acciones
  }
  estado.mazo = [...estado.mazoCompleto]
  estado.mano = []
  estado.descarte = []
  estado.turno = 0
  estado.fin = null
  estado.jugador.escudo = 0
  estado.jugador.energia = 0
}

// Estado de un único combate (lo usan los tests de combate.test.js)
export function crearEstado(idEnemigo = 'troll_puente') {
  return crearPartida([idEnemigo])
}
