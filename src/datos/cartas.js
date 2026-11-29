// Catálogo de cartas del juego.
//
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
}

// Mazo con el que empieza el duende: lista de ids (se pueden repetir)
export const MAZO_INICIAL = [
  'zarpazo', 'zarpazo', 'zarpazo', 'zarpazo',
  'seta_escudo', 'seta_escudo', 'seta_escudo', 'seta_escudo',
  'martillazo',
  'te_de_raices',
]
