import { describe, it, expect } from 'vitest'
import { crearPartida } from '../src/logica/estado.js'
import { iniciarCombate, robar, LIMITE_MANO } from '../src/logica/combate.js'
import {
  CURACION_TRAS_COMBATE,
  OPCIONES_RECOMPENSA,
  actualizarFase,
  elegirRecompensa,
  sortearRecompensas,
} from '../src/logica/partida.js'
import { RECOMPENSAS } from '../src/datos/cartas.js'
import { RECORRIDO } from '../src/datos/enemigos.js'

// Partida con el combate actual ya ganado
function ganarCombate(estado) {
  estado.enemigo.vida = 0
  estado.fin = 'victoria'
}

describe('crearPartida', () => {
  it('empieza contra el primer enemigo del recorrido', () => {
    const estado = crearPartida()
    expect(estado.fase).toBe('combate')
    expect(estado.ronda).toBe(0)
    expect(estado.enemigo.id).toBe(RECORRIDO[0])
    expect(estado.mazo).toHaveLength(estado.mazoCompleto.length)
  })
})

describe('sortearRecompensas', () => {
  it('devuelve cartas distintas de la lista de recompensas', () => {
    const ids = sortearRecompensas()
    expect(ids).toHaveLength(OPCIONES_RECOMPENSA)
    expect(new Set(ids).size).toBe(ids.length)
    ids.forEach((id) => expect(RECOMPENSAS).toContain(id))
  })
})

describe('actualizarFase', () => {
  it('no cambia nada mientras se juega', () => {
    const estado = crearPartida()
    iniciarCombate(estado)
    expect(actualizarFase(estado)).toBe(0)
    expect(estado.fase).toBe('combate')
  })

  it('tras ganar un combate que no es el último, ofrece recompensa y cura', () => {
    const estado = crearPartida()
    iniciarCombate(estado)
    estado.jugador.vida = 20
    ganarCombate(estado)

    const curado = actualizarFase(estado)
    expect(estado.fase).toBe('recompensa')
    expect(estado.recompensas).toHaveLength(OPCIONES_RECOMPENSA)
    expect(curado).toBe(Math.round(estado.jugador.vidaMax * CURACION_TRAS_COMBATE))
    expect(estado.jugador.vida).toBe(20 + curado)
  })

  it('la curación no pasa de la vida máxima', () => {
    const estado = crearPartida()
    iniciarCombate(estado)
    estado.jugador.vida = estado.jugador.vidaMax - 2
    ganarCombate(estado)
    expect(actualizarFase(estado)).toBe(2)
    expect(estado.jugador.vida).toBe(estado.jugador.vidaMax)
  })

  it('ganar el último combate gana la partida', () => {
    const estado = crearPartida(['lobo_gris'])
    iniciarCombate(estado)
    ganarCombate(estado)
    actualizarFase(estado)
    expect(estado.fase).toBe('victoria')
  })

  it('perder un combate pierde la partida', () => {
    const estado = crearPartida()
    iniciarCombate(estado)
    estado.jugador.vida = 0
    estado.fin = 'derrota'
    actualizarFase(estado)
    expect(estado.fase).toBe('derrota')
  })
})

describe('elegirRecompensa', () => {
  function enRecompensa() {
    const estado = crearPartida()
    iniciarCombate(estado)
    ganarCombate(estado)
    actualizarFase(estado)
    return estado
  }

  it('añade la carta al mazo y empieza el siguiente combate', () => {
    const estado = enRecompensa()
    const tamano = estado.mazoCompleto.length
    const id = estado.recompensas[0]
    const vida = estado.jugador.vida

    expect(elegirRecompensa(estado, id)).toBe(true)
    expect(estado.mazoCompleto).toHaveLength(tamano + 1)
    expect(estado.mazoCompleto.at(-1).id).toBe(id)
    expect(estado.ronda).toBe(1)
    expect(estado.fase).toBe('combate')
    expect(estado.enemigo.id).toBe(RECORRIDO[1])
    expect(estado.enemigo.vida).toBe(estado.enemigo.vidaMax)
    expect(estado.jugador.vida).toBe(vida)
    expect(estado.turno).toBe(1)
    expect(estado.mano.length + estado.mazo.length).toBe(tamano + 1)
  })

  it('las cartas nuevas tienen un uid que no se repite', () => {
    const estado = enRecompensa()
    elegirRecompensa(estado, estado.recompensas[0])
    const uids = estado.mazoCompleto.map((c) => c.uid)
    expect(new Set(uids).size).toBe(uids.length)
  })

  it('se puede no coger ninguna carta', () => {
    const estado = enRecompensa()
    const tamano = estado.mazoCompleto.length
    expect(elegirRecompensa(estado, null)).toBe(true)
    expect(estado.mazoCompleto).toHaveLength(tamano)
    expect(estado.ronda).toBe(1)
  })

  it('no acepta una carta que no se ha ofrecido', () => {
    const estado = enRecompensa()
    const otra = RECOMPENSAS.find((id) => !estado.recompensas.includes(id))
    expect(elegirRecompensa(estado, otra)).toBe(false)
    expect(estado.fase).toBe('recompensa')
  })

  it('no hace nada si no toca elegir recompensa', () => {
    const estado = crearPartida()
    expect(elegirRecompensa(estado, null)).toBe(false)
    expect(estado.ronda).toBe(0)
  })
})

describe('límite de mano', () => {
  it('no se roban más cartas de las que caben en la mano', () => {
    const estado = crearPartida()
    estado.mazo = [...estado.mazoCompleto, ...estado.mazoCompleto.map((c) => ({ ...c, uid: c.uid + 100 }))]
    robar(estado, 15)
    expect(estado.mano).toHaveLength(LIMITE_MANO)
  })
})
