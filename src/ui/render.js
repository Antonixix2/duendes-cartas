// Pinta en pantalla el estado de la partida. Solo lee el estado, nunca lo
// modifica: la lógica está en src/logica/combate.js.
import { intencionEnemigo, puedeJugar } from '../logica/combate.js'

const $ = (id) => document.getElementById(id)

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
    ? `<span class="escudo" title="Escudo">🛡️ ${luchador.escudo}</span>`
    : ''
}

function textoIntencion(accion) {
  if (!accion) return ''
  return accion.tipo === 'ataque'
    ? `<span class="intencion intencion--ataque" title="Va a atacar">⚔️ ${accion.valor}</span>`
    : `<span class="intencion intencion--defensa" title="Se va a proteger">🛡️ ${accion.valor}</span>`
}

function pintarEnemigo(estado) {
  const enemigo = estado.enemigo
  const intencion = estado.fin ? null : intencionEnemigo(estado)
  $('enemigo').innerHTML = `
    <div class="luchador__retrato">${enemigo.icono}</div>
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
    <div class="luchador__retrato">${jugador.icono}</div>
    <div class="luchador__datos">
      <h2 class="luchador__nombre">${jugador.nombre} ${escudo(jugador)}</h2>
      ${barraVida(jugador)}
      <p class="energia" aria-label="Energía: ${jugador.energia} de ${jugador.energiaMax}">
        ${orbes} <span>${jugador.energia} / ${jugador.energiaMax}</span>
      </p>
    </div>`
}

function pintarMano(estado) {
  $('mano').innerHTML = estado.mano.map((carta, indice) => {
    const jugable = puedeJugar(estado, carta)
    return `
      <button class="carta carta--${carta.tipo}" type="button" data-indice="${indice}"
              ${jugable ? '' : 'disabled'} aria-label="${carta.nombre}, coste ${carta.coste}: ${carta.texto}">
        <span class="carta__coste">${carta.coste}</span>
        <span class="carta__nombre">${carta.nombre}</span>
        <span class="carta__icono">${carta.icono}</span>
        <span class="carta__texto">${carta.texto}</span>
      </button>`
  }).join('')
}

function pintarFinal(estado) {
  $('final').hidden = !estado.fin
  if (!estado.fin) return
  const victoria = estado.fin === 'victoria'
  $('final-icono').textContent = victoria ? '🏆' : '💀'
  $('final-titulo').textContent = victoria
    ? `¡Has derrotado al ${estado.enemigo.nombre.toLowerCase()} en ${estado.turno} turnos!`
    : `El ${estado.enemigo.nombre.toLowerCase()} te ha vencido`
}

export function pintar(estado) {
  pintarEnemigo(estado)
  pintarJugador(estado)
  pintarMano(estado)
  pintarFinal(estado)
  $('num-mazo').textContent = estado.mazo.length
  $('num-descarte').textContent = estado.descarte.length
  $('btn-terminar').disabled = Boolean(estado.fin)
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
