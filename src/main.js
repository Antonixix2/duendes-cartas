// crear partida y unir botones
import { crearPartida } from './logica/estado.js'
import { iniciarCombate, intencionEnemigo, jugarCarta, terminarTurno } from './logica/combate.js'
import { actualizarFase, elegirRecompensa } from './logica/partida.js'
import { CARTAS } from './datos/cartas.js'
import { anotar, capitalizar, conArticulo, limpiarRegistro, mostrarAviso, pintar, sacudir } from './ui/render.js'

let estado

// Ejecuta una acción del juego y vuelve a pintar. Si algo falla, en lugar de
// dejar la pantalla rota enseña el error arriba.
function accion(funcion) {
  try {
    funcion()
    const curado = actualizarFase(estado)
    if (curado > 0) anotar(`Descansas un momento y recuperas ${curado} de vida.`)
    mostrarAviso('')
  } catch (error) {
    mostrarAviso(error.message)
    console.error(error)
  }
  try {
    pintar(estado)
  } catch (error) {
    mostrarAviso(error.message)
    console.error(error)
  }
}

function anunciarEnemigo() {
  anotar(`¡${capitalizar(conArticulo(estado.enemigo, 'un'))} te corta el paso! (combate ${estado.ronda + 1} de ${estado.recorrido.length})`)
}

function nuevaPartida() {
  estado = crearPartida()
  limpiarRegistro()
  accion(() => {
    iniciarCombate(estado)
    anunciarEnemigo()
  })
}

document.getElementById('mano').addEventListener('click', (evento) => {
  const boton = evento.target.closest('.carta')
  if (!boton) return

  accion(() => {
    const carta = estado.mano[Number(boton.dataset.indice)]
    const vidaEnemigo = estado.enemigo.vida
    if (jugarCarta(estado, Number(boton.dataset.indice))) {
      anotar(`Juegas ${carta.nombre}.`)
      if (estado.enemigo.vida < vidaEnemigo) sacudir('enemigo')
    }
  })
})

document.getElementById('btn-terminar').addEventListener('click', () => {
  accion(() => {
    const intencion = intencionEnemigo(estado)
    const vidaJugador = estado.jugador.vida
    terminarTurno(estado)

    const nombre = capitalizar(conArticulo(estado.enemigo, 'el'))
    if (intencion.tipo === 'ataque') {
      const dano = vidaJugador - estado.jugador.vida
      anotar(`${nombre} ataca con ${intencion.valor}: pierdes ${dano} de vida.`)
      if (dano > 0) sacudir('jugador')
    } else {
      anotar(`${nombre} se protege con ${intencion.valor} de escudo.`)
    }
    if (!estado.fin) anotar(`— Turno ${estado.turno} —`)
  })
})

// Pantalla de recompensa: elegir una de las cartas o ninguna
document.getElementById('recompensa-cartas').addEventListener('click', (evento) => {
  const boton = evento.target.closest('.carta')
  if (!boton) return
  accion(() => {
    const id = boton.dataset.id
    elegirRecompensa(estado, id)
    anotar(`${CARTAS[id].nombre} se une a tu mazo.`)
    anunciarEnemigo()
  })
})

document.getElementById('btn-saltar').addEventListener('click', () => {
  accion(() => {
    elegirRecompensa(estado, null)
    anunciarEnemigo()
  })
})

document.getElementById('btn-reiniciar').addEventListener('click', nuevaPartida)

nuevaPartida()
