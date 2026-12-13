/**
 * src/main.js
 *
 * Punto de entrada: une el kit (src/kit) con la app (src/app) y la arranca
 */

// 1. Estilos (Vite los procesa automáticamente)
import './style.css'

// 2. Kit, configuración y rutas de la app
import { renderApp, registerRoutes, logger } from '@kit'
import config from '@app/config.js'
import { routes } from '@app/routes.js'

// 3. Registrar los componentes de la app (App, páginas y componentes)
import '@app/index.js'

// 4. Registrar las rutas y poner el título
registerRoutes(routes)
document.title = config.name

// 5. Arrancar la aplicación
const appContainer = document.getElementById('app')
if (appContainer) {
  renderApp('App', appContainer)
} else {
  logger.error('❌ No se encontró el contenedor #app')
}

// 6. Devtools solo en desarrollo (no llegan al build). Desactívalas con VITE_DEVTOOLS=false
if (import.meta.env.DEV && import.meta.env.VITE_DEVTOOLS !== 'false') {
  import('@kit/devtools/devtools.js').then(({ startDevtools }) => startDevtools())
}
