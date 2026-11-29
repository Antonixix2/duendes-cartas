// ============================================================================
//  LÓGICA DE LA PARTIDA: varios combates seguidos
// ============================================================================
//
// Una partida es un recorrido de combates (estado.recorrido). Tras ganar uno:
//   - el duende recupera parte de la vida,
//   - elige una carta nueva para su mazo (o ninguna),
//   - y pasa al siguiente enemigo.
// Si gana el último combate, gana la partida. Si pierde uno, la pierde.
//
// estado.fase indica en qué momento está la partida:
//   'combate'     se está jugando un combate (las reglas están en combate.js)
//   'recompensa'  se ha ganado un combate y toca elegir carta
//   'victoria'    se ha ganado el último combate
//   'derrota'     el duende ha caído
// ============================================================================

import { CARTAS, RECOMPENSAS } from '../datos/cartas.js'
import { prepararCombate } from './estado.js'
import { barajar, iniciarCombate } from './combate.js'

// Cartas que se ofrecen al ganar un combate
export const OPCIONES_RECOMPENSA = 3

// Parte de la vida máxima que se recupera al ganar un combate (0.3 = 30 %)
export const CURACION_TRAS_COMBATE = 0.3

export function esUltimoCombate(estado) {
  return estado.ronda >= estado.recorrido.length - 1
}

// Devuelve `cantidad` ids distintos de cartas de recompensa, al azar
export function sortearRecompensas(cantidad = OPCIONES_RECOMPENSA) {
  return barajar(RECOMPENSAS).slice(0, cantidad)
}

// Cura al duende y devuelve cuánta vida ha recuperado de verdad
export function curar(jugador, porcentaje) {
  const antes = jugador.vida
  jugador.vida = Math.min(jugador.vidaMax, jugador.vida + Math.round(jugador.vidaMax * porcentaje))
  return jugador.vida - antes
}

// Se llama después de cada acción del jugador. Si el combate ha terminado,
// cambia la fase de la partida. Devuelve la vida curada (0 si no ha curado).
export function actualizarFase(estado) {
  if (estado.fase !== 'combate' || !estado.fin) return 0

  if (estado.fin === 'derrota') {
    estado.fase = 'derrota'
    return 0
  }

  if (esUltimoCombate(estado)) {
    estado.fase = 'victoria'
    return 0
  }

  estado.fase = 'recompensa'
  estado.recompensas = sortearRecompensas()
  return curar(estado.jugador, CURACION_TRAS_COMBATE)
}

// El jugador elige la carta `idCarta` (o null para no coger ninguna) y empieza
// el siguiente combate del recorrido.
export function elegirRecompensa(estado, idCarta) {
  if (estado.fase !== 'recompensa') return false
  if (idCarta !== null && !estado.recompensas.includes(idCarta)) return false

  if (idCarta !== null) {
    estado.mazoCompleto.push({ ...CARTAS[idCarta], uid: estado.siguienteUid })
    estado.siguienteUid += 1
  }

  estado.recompensas = []
  estado.ronda += 1
  estado.fase = 'combate'
  prepararCombate(estado, estado.recorrido[estado.ronda])
  iniciarCombate(estado)
  return true
}
