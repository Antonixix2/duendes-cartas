import { describe, it, expect } from 'vitest'
import { crearEstado } from '../src/logica/estado.js'
import {
  CARTAS_POR_TURNO,
  aplicarDano,
  intencionEnemigo,
  barajar,
  robar,
  comprobarFin,
  puedeJugar,
  jugarCarta,
  empezarTurno,
  turnoEnemigo,
  terminarTurno,
} from '../src/logica/combate.js'

// Carta de prueba con el coste y el efecto que queramos
let siguienteUid = 1000
function carta(coste, efecto) {
  return { id: 'prueba', nombre: 'Prueba', coste, tipo: 'ataque', icono: '❔', texto: '', efecto, uid: siguienteUid++ }
}

describe('aplicarDano (ejemplo ya hecho)', () => {
  it('el escudo absorbe primero', () => {
    const luchador = { vida: 20, escudo: 5 }
    expect(aplicarDano(luchador, 8)).toBe(3)
    expect(luchador).toEqual({ vida: 17, escudo: 0 })
  })

  it('la vida no baja de 0', () => {
    const luchador = { vida: 4, escudo: 0 }
    aplicarDano(luchador, 10)
    expect(luchador.vida).toBe(0)
  })
})

describe('intencionEnemigo (ejemplo ya hecho)', () => {
  it('recorre el patrón en bucle', () => {
    const estado = crearEstado()
    const largo = estado.enemigo.patron.length
    estado.enemigo.paso = largo
    expect(intencionEnemigo(estado)).toBe(estado.enemigo.patron[0])
  })
})

describe('barajar', () => {
  it('devuelve los mismos elementos', () => {
    const lista = [1, 2, 3, 4, 5, 6, 7, 8]
    expect([...barajar(lista)].sort()).toEqual([...lista].sort())
  })

  it('no modifica la lista original', () => {
    const lista = [1, 2, 3, 4, 5]
    const copia = [...lista]
    const resultado = barajar(lista)
    expect(lista).toEqual(copia)
    expect(resultado).not.toBe(lista)
  })

  it('cambia el orden (al menos alguna vez en 20 intentos)', () => {
    const lista = Array.from({ length: 10 }, (_, i) => i)
    const algunaDistinta = Array.from({ length: 20 }, () => barajar(lista))
      .some((r) => r.join() !== lista.join())
    expect(algunaDistinta).toBe(true)
  })
})

describe('robar', () => {
  it('pasa cartas de arriba del mazo a la mano', () => {
    const estado = crearEstado()
    const arriba = estado.mazo.at(-1)
    const total = estado.mazo.length
    robar(estado, 3)
    expect(estado.mano).toHaveLength(3)
    expect(estado.mazo).toHaveLength(total - 3)
    expect(estado.mano[0]).toBe(arriba)
  })

  it('si el mazo se acaba, baraja el descarte y sigue robando', () => {
    const estado = crearEstado()
    estado.descarte = estado.mazo.splice(0, 8) // 2 en el mazo, 8 en el descarte
    robar(estado, 5)
    expect(estado.mano).toHaveLength(5)
    expect(estado.mazo).toHaveLength(5)
    expect(estado.descarte).toHaveLength(0)
  })

  it('si no quedan cartas en ningún sitio, para sin error', () => {
    const estado = crearEstado()
    estado.mazo = [carta(1, {}), carta(1, {})]
    robar(estado, 5)
    expect(estado.mano).toHaveLength(2)
    expect(estado.mazo).toHaveLength(0)
  })
})

describe('comprobarFin', () => {
  it('null si los dos siguen vivos', () => {
    const estado = crearEstado()
    expect(comprobarFin(estado)).toBe(null)
    expect(estado.fin).toBe(null)
  })

  it('victoria si el enemigo llega a 0', () => {
    const estado = crearEstado()
    estado.enemigo.vida = 0
    expect(comprobarFin(estado)).toBe('victoria')
    expect(estado.fin).toBe('victoria')
  })

  it('derrota si el jugador llega a 0', () => {
    const estado = crearEstado()
    estado.jugador.vida = 0
    expect(comprobarFin(estado)).toBe('derrota')
  })
})

describe('puedeJugar', () => {
  it('true con energía suficiente', () => {
    const estado = crearEstado()
    estado.jugador.energia = 2
    expect(puedeJugar(estado, carta(2, {}))).toBe(true)
  })

  it('false sin energía suficiente', () => {
    const estado = crearEstado()
    estado.jugador.energia = 1
    expect(puedeJugar(estado, carta(2, {}))).toBe(false)
  })

  it('false si la partida ya ha terminado', () => {
    const estado = crearEstado()
    estado.jugador.energia = 3
    estado.fin = 'victoria'
    expect(puedeJugar(estado, carta(0, {}))).toBe(false)
  })
})

describe('jugarCarta', () => {
  it('paga la energía y mueve la carta al descarte', () => {
    const estado = crearEstado()
    const c = carta(2, {})
    estado.jugador.energia = 3
    estado.mano = [c]
    expect(jugarCarta(estado, 0)).toBe(true)
    expect(estado.jugador.energia).toBe(1)
    expect(estado.mano).toHaveLength(0)
    expect(estado.descarte).toContain(c)
  })

  it('aplica daño y escudo', () => {
    const estado = crearEstado()
    estado.jugador.energia = 3
    estado.enemigo.escudo = 2
    estado.mano = [carta(1, { dano: 6, escudo: 4 })]
    jugarCarta(estado, 0)
    expect(estado.enemigo.vida).toBe(estado.enemigo.vidaMax - 4)
    expect(estado.enemigo.escudo).toBe(0)
    expect(estado.jugador.escudo).toBe(4)
  })

  it('aplica robar y energía', () => {
    const estado = crearEstado()
    estado.jugador.energia = 1
    estado.mano = [carta(1, { robar: 2, energia: 1 })]
    jugarCarta(estado, 0)
    expect(estado.mano).toHaveLength(2)
    expect(estado.jugador.energia).toBe(1)
  })

  it('no hace nada si no hay energía', () => {
    const estado = crearEstado()
    const c = carta(3, { dano: 10 })
    estado.jugador.energia = 1
    estado.mano = [c]
    expect(jugarCarta(estado, 0)).toBe(false)
    expect(estado.mano).toEqual([c])
    expect(estado.enemigo.vida).toBe(estado.enemigo.vidaMax)
  })

  it('detecta la victoria', () => {
    const estado = crearEstado()
    estado.jugador.energia = 3
    estado.enemigo.vida = 5
    estado.mano = [carta(1, { dano: 6 })]
    jugarCarta(estado, 0)
    expect(estado.fin).toBe('victoria')
  })
})

describe('empezarTurno', () => {
  it('suma el turno, quita el escudo, llena la energía y roba', () => {
    const estado = crearEstado()
    estado.jugador.escudo = 7
    empezarTurno(estado)
    expect(estado.turno).toBe(1)
    expect(estado.jugador.escudo).toBe(0)
    expect(estado.jugador.energia).toBe(estado.jugador.energiaMax)
    expect(estado.mano).toHaveLength(CARTAS_POR_TURNO)
  })
})

describe('turnoEnemigo', () => {
  it('ataca según su intención y avanza el paso', () => {
    const estado = crearEstado()
    estado.enemigo.patron = [{ tipo: 'ataque', valor: 8 }]
    estado.jugador.escudo = 3
    turnoEnemigo(estado)
    expect(estado.jugador.vida).toBe(estado.jugador.vidaMax - 5)
    expect(estado.enemigo.paso).toBe(1)
  })

  it('se defiende y su escudo anterior se pierde', () => {
    const estado = crearEstado()
    estado.enemigo.patron = [{ tipo: 'defensa', valor: 6 }]
    estado.enemigo.escudo = 10
    turnoEnemigo(estado)
    expect(estado.enemigo.escudo).toBe(6)
  })

  it('detecta la derrota', () => {
    const estado = crearEstado()
    estado.enemigo.patron = [{ tipo: 'ataque', valor: 99 }]
    turnoEnemigo(estado)
    expect(estado.fin).toBe('derrota')
  })
})

describe('terminarTurno', () => {
  it('descarta la mano, juega el enemigo y empieza otro turno', () => {
    const estado = crearEstado()
    empezarTurno(estado)
    terminarTurno(estado)
    expect(estado.turno).toBe(2)
    expect(estado.enemigo.paso).toBe(1)
    expect(estado.mano).toHaveLength(CARTAS_POR_TURNO)
    expect(estado.mazo.length + estado.mano.length + estado.descarte.length).toBe(10)
  })

  it('no empieza otro turno si el jugador ha perdido', () => {
    const estado = crearEstado()
    empezarTurno(estado)
    estado.enemigo.patron = [{ tipo: 'ataque', valor: 99 }]
    terminarTurno(estado)
    expect(estado.fin).toBe('derrota')
    expect(estado.turno).toBe(1)
  })
})
