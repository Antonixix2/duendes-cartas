// Pinta en pantalla el estado de la partida. Solo lee el estado, nunca lo
// modifica: la lógica está en src/logica/combate.js.
import { CARTAS } from '../datos/cartas.js'
import { ENEMIGOS } from '../datos/enemigos.js'
import { intencionEnemigo, puedeJugar } from '../logica/combate.js'
import { ICONOS } from './iconos.js'

const $ = (id) => document.getElementById(id)

// SVG de game-icons por su nombre. Si no está en ICONOS (por ejemplo un emoji),
// devuelve el texto tal cual.
export function icono(nombre) {
  const cuerpo = ICONOS[nombre]
  return cuerpo
    ? `<svg class="icono" viewBox="0 0 512 512" aria-hidden="true">${cuerpo}</svg>`
    : nombre
}

// Nombre del enemigo con artículo: conArticulo(troll, 'al') → "al troll del puente"
const ARTICULOS = { al: ['al', 'a la'], el: ['el', 'la'], un: ['un', 'una'] }
export function conArticulo(enemigo, forma) {
  const articulo = ARTICULOS[forma][enemigo.femenino ? 1 : 0]
  return `${articulo} ${enemigo.nombre.toLowerCase()}`
}

function barraVida(luchador) {
  const porcentaje = Math.round((luchador.vida / luchador.vidaMax) * 100)
  return `
    <div class="vida" role="meter" aria-valuemin="0" aria-valuemax="${luchador.vidaMax}" aria-valuenow="${luchador.vida}" aria-label="Vida">
      <div class="vida__relleno" style="width: ${porcentaje}%"></div>
      <span class="vida__texto">${luchador.vida} / ${luchador.vidaMax}</span>
    </div>`
}

function escudo(luchador) {
  return luchador.escudo > 0
    ? `<span class="escudo" title="Escudo">${icono('checked-shield')} ${luchador.escudo}</span>`
    : ''
}

function textoIntencion(accion) {
  if (!accion) return ''
  return accion.tipo === 'ataque'
    ? `<span class="intencion intencion--ataque" title="Va a atacar">${icono('crossed-swords')} ${accion.valor}</span>`
    : `<span class="intencion intencion--defensa" title="Se va a proteger">${icono('checked-shield')} ${accion.valor}</span>`
}

// Foto del luchador; si no tiene o el archivo no carga, se queda el emoji.
// `clase` permite reutilizarlo en tamaños distintos (retrato grande, recorrido…)
function retrato(luchador, clase = 'luchador__retrato') {
  const foto = luchador.foto
    ? `<img class="retrato__foto" src="${import.meta.env.BASE_URL}${luchador.foto}" alt=""
            onerror="this.parentElement.classList.remove('retrato--con-foto')">`
    : ''
  return `<div class="${clase} ${foto ? 'retrato--con-foto' : ''}">
      ${foto}<span class="retrato__icono">${luchador.icono}</span>
    </div>`
}

function pintarEnemigo(estado) {
  const enemigo = estado.enemigo
  const intencion = estado.fin ? null : intencionEnemigo(estado)
  $('enemigo').innerHTML = `
    ${retrato(enemigo)}
    <div class="luchador__datos">
      <h2 class="luchador__nombre">${enemigo.nombre} ${escudo(enemigo)}</h2>
      ${barraVida(enemigo)}
      <p class="luchador__intencion">Próxima acción: ${textoIntencion(intencion)}</p>
    </div>`
}

function pintarJugador(estado) {
  const jugador = estado.jugador
  const orbes = Array.from({ length: Math.max(jugador.energiaMax, jugador.energia) }, (_, i) =>
    `<span class="orbe ${i < jugador.energia ? 'orbe--llena' : ''}"></span>`).join('')

  $('jugador').innerHTML = `
    ${retrato(jugador)}
    <div class="luchador__datos">
      <h2 class="luchador__nombre">${jugador.nombre} ${escudo(jugador)}</h2>
      ${barraVida(jugador)}
      <p class="energia" aria-label="Energía: ${jugador.energia} de ${jugador.energiaMax}">
        ${orbes} <span>${jugador.energia} / ${jugador.energiaMax}</span>
      </p>
    </div>`
}

// HTML de una carta. `atributos` son los data-* que necesite quien la pinte
function htmlCarta(carta, atributos, habilitada = true) {
  return `
      <button class="carta carta--${carta.tipo}" type="button" ${atributos}
              ${habilitada ? '' : 'disabled'} aria-label="${carta.nombre}, coste ${carta.coste}: ${carta.texto}">
        <span class="carta__coste">${carta.coste}</span>
        <span class="carta__nombre">${carta.nombre}</span>
        <span class="carta__icono">${icono(carta.icono)}</span>
        <span class="carta__texto">${carta.texto}</span>
      </button>`
}

function pintarMano(estado) {
  $('mano').innerHTML = estado.mano
    .map((carta, indice) => htmlCarta(carta, `data-indice="${indice}"`, puedeJugar(estado, carta)))
    .join('')
}

// Fila con los enemigos del recorrido: vencidos, actual y por llegar
function pintarProgreso(estado) {
  $('progreso').innerHTML = estado.recorrido.map((id, i) => {
    const vencido = i < estado.ronda || (i === estado.ronda && estado.fin === 'victoria')
    const clase = vencido ? 'progreso__paso--vencido' : i === estado.ronda ? 'progreso__paso--actual' : ''
    const enemigo = ENEMIGOS[id]
    return `<li class="progreso__paso ${clase}" title="${enemigo.nombre}">
      ${vencido ? '<span class="progreso__icono">✔️</span>' : retrato(enemigo, 'progreso__icono')}
      <span class="progreso__texto">${i + 1}. ${enemigo.nombre}</span>
    </li>`
  }).join('')
}

function pintarRecompensa(estado) {
  $('recompensa').hidden = estado.fase !== 'recompensa'
  if (estado.fase !== 'recompensa') return
  $('recompensa-titulo').textContent = `¡Has vencido ${conArticulo(estado.enemigo, 'al')}!`
  $('recompensa-texto').textContent =
    `Elige una carta para tu mazo (ahora tiene ${estado.mazoCompleto.length}). Vida: ${estado.jugador.vida} / ${estado.jugador.vidaMax}.`
  $('recompensa-cartas').innerHTML = estado.recompensas
    .map((id) => htmlCarta(CARTAS[id], `data-id="${id}"`))
    .join('')
}

function pintarFinal(estado) {
  const terminada = estado.fase === 'victoria' || estado.fase === 'derrota'
  $('final').hidden = !terminada
  if (!terminada) return

  const total = estado.recorrido.length
  if (estado.fase === 'victoria') {
    $('final-icono').textContent = '🏆'
    $('final-titulo').textContent = '¡Has limpiado el bosque!'
    $('final-texto').textContent =
      `Has vencido a los ${total} enemigos con ${estado.jugador.vida} de vida y un mazo de ${estado.mazoCompleto.length} cartas.`
  } else {
    $('final-icono').textContent = '💀'
    $('final-titulo').textContent = `${capitalizar(conArticulo(estado.enemigo, 'el'))} te ha vencido`
    $('final-texto').textContent = `Has llegado al combate ${estado.ronda + 1} de ${total}.`
  }
}

export function pintar(estado) {
  pintarEnemigo(estado)
  pintarJugador(estado)
  pintarMano(estado)
  pintarProgreso(estado)
  pintarRecompensa(estado)
  pintarFinal(estado)
  $('num-mazo').textContent = estado.mazo.length
  $('num-descarte').textContent = estado.descarte.length
  $('btn-terminar').disabled = Boolean(estado.fin)
}

export function capitalizar(texto) {
  return texto.charAt(0).toUpperCase() + texto.slice(1)
}

export function anotar(texto) {
  const linea = document.createElement('li')
  linea.textContent = texto
  $('registro').prepend(linea)
}

export function limpiarRegistro() {
  $('registro').innerHTML = ''
}

// Animación corta cuando un luchador recibe daño
export function sacudir(id) {
  const el = $(id)
  el.classList.remove('golpe')
  void el.offsetWidth // reinicia la animación
  el.classList.add('golpe')
}

export function mostrarAviso(texto) {
  const aviso = $('aviso')
  aviso.textContent = `🛠️ ${texto}`
  aviso.hidden = !texto
}
