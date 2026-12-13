/**
 * src/app/App.js
 *
 * Componente raíz de la aplicación: aquí va lo común a todas las páginas
 */

import { define, h, c } from '@kit'

define('App', () =>
  h('div', { className: 'app-wrapper' },
    c('Router')
  )
)
