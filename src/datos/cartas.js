// cartas y mazos

// Cada carta es un objeto con:
//   id      identificador único (texto, sin espacios)
//   nombre  lo que se ve en la carta
//   coste   energía que cuesta jugarla
//   tipo    'ataque' | 'defensa' | 'habilidad' (solo cambia el color)
//   icono   un emoji para la ilustración
//   texto   la descripción que se muestra
//   efecto  lo que hace al jugarla. Puede tener cualquiera de estas claves:
//             dano     daño al enemigo
//             escudo   escudo para el duende
//             robar    cartas que robas
//             energia  energía que recuperas
//
// Son ejemplos: cambia los nombres, los números y añade las tuyas.

//cartas base

export const CARTAS = {
  zarpazo: {
    id: 'zarpazo',
    nombre: 'Zarpazo',
    coste: 1,
    tipo: 'ataque',
    icono: '🗡️',
    texto: 'Haz 6 de daño.',
    efecto: { dano: 6 },
  },
  seta_escudo: {
    id: 'seta_escudo',
    nombre: 'Seta escudo',
    coste: 1,
    tipo: 'defensa',
    icono: '🍄',
    texto: 'Gana 5 de escudo.',
    efecto: { escudo: 5 },
  },
  martillazo: {
    id: 'martillazo',
    nombre: 'Martillazo',
    coste: 2,
    tipo: 'ataque',
    icono: '🔨',
    texto: 'Haz 14 de daño.',
    efecto: { dano: 14 },
  },
  trampa_bellotas: {
    id: 'trampa_bellotas',
    nombre: 'Trampa de bellotas',
    coste: 1,
    tipo: 'ataque',
    icono: '🌰',
    texto: 'Haz 4 de daño. Gana 3 de escudo.',
    efecto: { dano: 4, escudo: 3 },
  },
  te_de_raices: {
    id: 'te_de_raices',
    nombre: 'Té de raíces',
    coste: 0,
    tipo: 'habilidad',
    icono: '🍵',
    texto: 'Roba 2 cartas.',
    efecto: { robar: 2 },
  },

  //  cartas recompensa
  golpe_rapido: {
    id: 'golpe_rapido',
    nombre: 'Golpe rápido',
    coste: 0,
    tipo: 'ataque',
    icono: '💨',
    texto: 'Haz 4 de daño.',
    efecto: { dano: 4 },
  },
  embestida: {
    id: 'embestida',
    nombre: 'Embestida',
    coste: 1,
    tipo: 'ataque',
    icono: '🐗',
    texto: 'Haz 9 de daño.',
    efecto: { dano: 9 },
  },
  lluvia_pinas: {
    id: 'lluvia_pinas',
    nombre: 'Lluvia de piñas',
    coste: 3,
    tipo: 'ataque',
    icono: '🌲',
    texto: 'Haz 26 de daño.',
    efecto: { dano: 26 },
  },
  nube_esporas: {
    id: 'nube_esporas',
    nombre: 'Nube de esporas',
    coste: 2,
    tipo: 'ataque',
    icono: '🌫️',
    texto: 'Haz 10 de daño. Gana 7 de escudo.',
    efecto: { dano: 10, escudo: 7 },
  },
  corteza: {
    id: 'corteza',
    nombre: 'Piel de corteza',
    coste: 1,
    tipo: 'defensa',
    icono: '🪵',
    texto: 'Gana 8 de escudo.',
    efecto: { escudo: 8 },
  },
  muro_raices: {
    id: 'muro_raices',
    nombre: 'Muro de raíces',
    coste: 2,
    tipo: 'defensa',
    icono: '🌿',
    texto: 'Gana 15 de escudo.',
    efecto: { escudo: 15 },
  },
  ardilla_mensajera: {
    id: 'ardilla_mensajera',
    nombre: 'Ardilla mensajera',
    coste: 1,
    tipo: 'habilidad',
    icono: '🐿️',
    texto: 'Roba 3 cartas.',
    efecto: { robar: 3 },
  },
  nectar_dorado: {
    id: 'nectar_dorado',
    nombre: 'Néctar dorado',
    coste: 0,
    tipo: 'habilidad',
    icono: '🍯',
    texto: 'Gana 2 de energía.',
    efecto: { energia: 2 },
  },
}

// Mazo inicial, lista de ids
export const MAZO_INICIAL = [
  'zarpazo', 'zarpazo', 'zarpazo', 'zarpazo',
  'seta_escudo', 'seta_escudo', 'seta_escudo', 'seta_escudo',
  'martillazo',
  'te_de_raices',
]

// Cartas de recompensa al acabar un combate
export const RECOMPENSAS = [
  'trampa_bellotas',
  'golpe_rapido',
  'embestida',
  'lluvia_pinas',
  'nube_esporas',
  'corteza',
  'muro_raices',
  'ardilla_mensajera',
  'nectar_dorado',
]
