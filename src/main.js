// Punto de entrada: crea la partida y conecta los botones con la lógica.
import { crearEstado } from './logica/estado.js'
import { iniciarCombate, intencionEnemigo, jugarCarta, terminarTurno } from './logica/combate.js'
import { anotar, limpiarRegistro, mostrarAviso, pintar, sacudir } from './ui/render.js'

let estado

// Ejecuta una acción del juego. Si una función de combate.js aún no está
// programada, en lugar de romperse enseña un aviso con cuál falta.
function accion(funcion) {
  try {
    funcion()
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

function nuevaPartida() {
  estado = crearEstado()
  limpiarRegistro()
  accion(() => {
    iniciarCombate(estado)
    anotar(`¡Un ${estado.enemigo.nombre.toLowerCase()} te corta el paso!`)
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

    const nombre = estado.enemigo.nombre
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

document.getElementById('btn-reiniciar').addEventListener('click', nuevaPartida)

nuevaPartida()
