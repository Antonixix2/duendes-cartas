// Copia a src/ui/iconos.js solo los iconos de game-icons.net que usa el juego,
// para no meter los más de 4.000 del paquete en la web.
//
// Uso: añade el nombre a la lista (búscalo en https://game-icons.net) y ejecuta
//   npm run iconos
//
// Iconos de game-icons.net, licencia CC BY 3.0.
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'

const USADOS = [
  // cartas
  'claw-slashes', 'spotted-mushroom', 'warhammer', 'acorn', 'teapot-leaves',
  'quick-slash', 'boar', 'pine-tree', 'poison-gas', 'log', 'tree-roots',
  'squirrel', 'honey-jar',
  // intención del enemigo y escudo
  'crossed-swords', 'checked-shield',
]

const require = createRequire(import.meta.url)
const set = JSON.parse(readFileSync(require.resolve('@iconify-json/game-icons/icons.json'), 'utf8'))

const iconos = {}
for (const nombre of USADOS) {
  const icono = set.icons[nombre]
  if (!icono) throw new Error(`No existe el icono "${nombre}" en game-icons`)
  iconos[nombre] = icono.body
}

writeFileSync('src/ui/iconos.js', `// Generado con "npm run iconos" (scripts/iconos.js). No lo edites a mano.
// Iconos de game-icons.net (https://game-icons.net), licencia CC BY 3.0.
export const ICONOS = ${JSON.stringify(iconos, null, 2)}
`)
console.log(`${USADOS.length} iconos escritos en src/ui/iconos.js`)
