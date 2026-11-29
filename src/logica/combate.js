// ============================================================================
//  LÓGICA DEL COMBATE  ·  este archivo es el que tienes que programar tú
// ============================================================================
//
// La interfaz (src/ui) ya está hecha: solo llama a estas funciones y vuelve a
// pintar la pantalla con lo que haya en el estado. Ver src/logica/estado.js
// para la forma del objeto `estado`.
//
// Cómo saber si vas bien:
//   npm test          pasa los tests de tests/combate.test.js
//   npm run test:watch  los vuelve a pasar cada vez que guardas
//   npm run dev       abre el juego en el navegador
//
// Orden recomendado: barajar → robar → comprobarFin → puedeJugar →
// jugarCarta → empezarTurno → turnoEnemigo → terminarTurno
// ============================================================================

export const CARTAS_POR_TURNO = 5

function pendiente(nombre) {
  throw new Error(`Falta programar ${nombre}() en src/logica/combate.js`)
}

// ----------------------------------------------------------------------------
// EJEMPLO YA HECHO: así es como se espera que sean las funciones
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
// TU PARTE
// ----------------------------------------------------------------------------

// Devuelve una COPIA de `lista` con los elementos en orden aleatorio.
// No debe modificar la lista original.
// Pista: el algoritmo de Fisher-Yates (el mismo `mezclar` de tu sudoku).
export function barajar(lista) {
  pendiente('barajar')
}

// Pasa `cantidad` cartas del mazo a la mano, de una en una.
// - Se roba la última carta del array `mazo` (la de arriba): usa pop().
// - Si el mazo se queda vacío y quedan cartas en el descarte, se barajan las
//   del descarte, pasan a ser el mazo y el descarte queda vacío.
// - Si no quedan cartas ni en el mazo ni en el descarte, se para sin error.
export function robar(estado, cantidad) {
  pendiente('robar')
}

// Mira si ha terminado la partida y lo guarda en estado.fin:
// - 'victoria' si el enemigo tiene 0 de vida
// - 'derrota' si el jugador tiene 0 de vida
// - null si los dos siguen vivos
// Devuelve el mismo valor que guarda.
export function comprobarFin(estado) {
  pendiente('comprobarFin')
}

// true si el jugador puede jugar `carta` ahora mismo: la partida no ha
// terminado y tiene energía suficiente para pagar su coste.
export function puedeJugar(estado, carta) {
  pendiente('puedeJugar')
}

// Juega la carta que está en la posición `indice` de la mano.
// Si no se puede jugar (ver puedeJugar), no hace nada y devuelve false.
// Si se puede:
//   1. Resta su coste a la energía del jugador.
//   2. La quita de la mano y la pone en el descarte.
//   3. Aplica su efecto (cada clave es opcional):
//        dano    → aplicarDano al enemigo
//        escudo  → se suma al escudo del jugador
//        energia → se suma a la energía del jugador
//        robar   → robar esa cantidad de cartas
//   4. Llama a comprobarFin.
//   5. Devuelve true.
export function jugarCarta(estado, indice) {
  pendiente('jugarCarta')
}

// Empieza un turno nuevo del jugador:
// - suma 1 al turno
// - el escudo del jugador vuelve a 0 (solo dura un turno)
// - la energía se llena hasta energiaMax
// - roba CARTAS_POR_TURNO cartas
export function empezarTurno(estado) {
  pendiente('empezarTurno')
}

// El enemigo hace su acción:
// - su escudo vuelve a 0 (el que ganó en su turno anterior ya se ha gastado)
// - mira su intención (intencionEnemigo) y la ejecuta:
//     'ataque'  → aplicarDano al jugador con el valor
//     'defensa' → suma el valor a su escudo
// - avanza su paso en 1
// - llama a comprobarFin
export function turnoEnemigo(estado) {
  pendiente('turnoEnemigo')
}

// Cuando el jugador pulsa "Terminar turno":
// 1. Todas las cartas de la mano pasan al descarte.
// 2. Juega el enemigo (turnoEnemigo).
// 3. Si la partida no ha terminado, empieza el siguiente turno del jugador.
export function terminarTurno(estado) {
  pendiente('terminarTurno')
}

// ----------------------------------------------------------------------------
// Ya hecho: prepara el primer turno de la partida
// ----------------------------------------------------------------------------
export function iniciarCombate(estado) {
  estado.mazo = barajar(estado.mazo)
  empezarTurno(estado)
}
