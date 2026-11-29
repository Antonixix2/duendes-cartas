// ============================================================================
//  LÓGICA DEL COMBATE
// ============================================================================
//
// Todas las reglas del juego. Estas funciones solo leen y modifican el objeto
// `estado` (ver src/logica/estado.js), nunca tocan el DOM: la interfaz
// (src/ui) llama a estas funciones y luego vuelve a pintar la pantalla.
// Por eso se pueden probar con tests sin abrir el navegador
// (tests/combate.test.js).
//
// Flujo de una partida:
//   iniciarCombate → empezarTurno (robar 5)
//   el jugador usa jugarCarta varias veces
//   terminarTurno → descartar mano → turnoEnemigo → empezarTurno → ...
//   hasta que comprobarFin detecta victoria o derrota
// ============================================================================

export const CARTAS_POR_TURNO = 5
export const LIMITE_MANO = 10

// ----------------------------------------------------------------------------
// Daño e intención del enemigo
// ----------------------------------------------------------------------------

// Quita `cantidad` de vida a un luchador (jugador o enemigo).
// El escudo absorbe el daño primero y lo que sobra va a la vida.
// La vida nunca baja de 0. Devuelve el daño que ha llegado a la vida.
export function aplicarDano(luchador, cantidad) {
  const absorbido = Math.min(luchador.escudo, cantidad)
  luchador.escudo -= absorbido

  const restante = cantidad - absorbido
  const vidaAntes = luchador.vida
  luchador.vida = Math.max(0, luchador.vida - restante)

  return vidaAntes - luchador.vida
}

// Devuelve la próxima acción del enemigo según su patrón, que se repite en
// bucle: paso 0 → patron[0], paso 1 → patron[1]... y al acabar vuelve al 0.
export function intencionEnemigo(estado) {
  const { patron, paso } = estado.enemigo
  return patron[paso % patron.length]
}

// ----------------------------------------------------------------------------
// Mazo
// ----------------------------------------------------------------------------

// Devuelve una copia de `lista` en orden aleatorio, sin modificar la original.
// Algoritmo de Fisher-Yates: se recorre la lista desde el final y cada
// elemento se intercambia con otro al azar de los que quedan por delante.
// Así todas las ordenaciones posibles tienen la misma probabilidad.
export function barajar(lista) {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}

// Pasa `cantidad` cartas del mazo a la mano, de una en una.
// Se roba la de arriba (la última del array). Si el mazo se acaba, el
// descarte se baraja y pasa a ser el mazo. Se para si no queda nada que
// robar o si la mano ya tiene el máximo de cartas.
export function robar(estado, cantidad) {
  for (let i = 0; i < cantidad; i++) {
    if (estado.mano.length >= LIMITE_MANO) return
    if (estado.mazo.length === 0) {
      if (estado.descarte.length === 0) return
      estado.mazo = barajar(estado.descarte)
      estado.descarte = []
    }
    estado.mano.push(estado.mazo.pop())
  }
}

// ----------------------------------------------------------------------------
// Final de la partida
// ----------------------------------------------------------------------------

// Guarda en estado.fin 'victoria', 'derrota' o null y lo devuelve.
// Se mira primero al enemigo: si una carta lo mata, ganas aunque estés a 0.
export function comprobarFin(estado) {
  if (estado.enemigo.vida <= 0) {
    estado.fin = 'victoria'
  } else if (estado.jugador.vida <= 0) {
    estado.fin = 'derrota'
  } else {
    estado.fin = null
  }
  return estado.fin
}

// ----------------------------------------------------------------------------
// Turno del jugador
// ----------------------------------------------------------------------------

// true si la partida sigue y el jugador tiene energía para pagar la carta.
export function puedeJugar(estado, carta) {
  return !estado.fin && carta.coste <= estado.jugador.energia
}

// Juega la carta de la posición `indice` de la mano. Devuelve false si no se
// puede jugar (sin energía o partida terminada) y true si se ha jugado.
export function jugarCarta(estado, indice) {
  const carta = estado.mano[indice]
  if (!carta || !puedeJugar(estado, carta)) return false

  // Se paga y la carta va al descarte antes de aplicar el efecto, para que
  // una carta que roba no pueda robarse a sí misma.
  estado.jugador.energia -= carta.coste
  estado.mano.splice(indice, 1)
  estado.descarte.push(carta)

  const { dano, escudo, energia, robar: cartasARobar } = carta.efecto
  if (dano) aplicarDano(estado.enemigo, dano)
  if (escudo) estado.jugador.escudo += escudo
  if (energia) estado.jugador.energia += energia
  if (cartasARobar) robar(estado, cartasARobar)

  comprobarFin(estado)
  return true
}

// Empieza un turno del jugador: el escudo del turno anterior se pierde, la
// energía se llena y se roban las cartas del turno.
export function empezarTurno(estado) {
  estado.turno += 1
  estado.jugador.escudo = 0
  estado.jugador.energia = estado.jugador.energiaMax
  robar(estado, CARTAS_POR_TURNO)
}

// ----------------------------------------------------------------------------
// Turno del enemigo
// ----------------------------------------------------------------------------

// El enemigo pierde el escudo de su turno anterior (ya le ha protegido durante
// el tuyo), hace la acción que había anunciado y avanza en su patrón.
export function turnoEnemigo(estado) {
  const enemigo = estado.enemigo
  enemigo.escudo = 0

  const accion = intencionEnemigo(estado)
  if (accion.tipo === 'ataque') {
    aplicarDano(estado.jugador, accion.valor)
  } else if (accion.tipo === 'defensa') {
    enemigo.escudo += accion.valor
  }

  enemigo.paso += 1
  comprobarFin(estado)
}

// Al pulsar "Terminar turno": la mano se descarta, juega el enemigo y, si la
// partida sigue, empieza el siguiente turno del jugador.
export function terminarTurno(estado) {
  estado.descarte.push(...estado.mano)
  estado.mano = []

  turnoEnemigo(estado)
  if (!estado.fin) empezarTurno(estado)
}

// ----------------------------------------------------------------------------
// Inicio
// ----------------------------------------------------------------------------

// Prepara el primer turno de la partida.
export function iniciarCombate(estado) {
  estado.mazo = barajar(estado.mazo)
  empezarTurno(estado)
}
