/**
 * src/kit/index.js — punto de entrada único del kit
 *
 *   import { signal, computed, h, For, Show, define, Link, navigate, resource } from '@kit'
 *
 * Reexporta la API pública; los módulos internos siguen disponibles en '@kit/…'
 * (@kit/core/signal.js, @kit/dom/dom.js…) para usos avanzados.
 * El kit no importa nada de src/app: la tabla de rutas vive en src/app/routes.js y
 * main.js la registra con registerRoutes(routes).
 */

// Registra el componente Router (lo usa App con c('Router'))
import './router/Router.js'


// Reactividad
export {
  signal, computed, effect, untrack, Batch,
  createRoot, onCleanup, getOwner, runWithOwner, getStats
} from './core/signal.js'
export { resource } from './core/resource.js'
export { debounced } from './core/debounced.js'
export { on } from './core/on.js'

// DOM
export { h, For, Show, Dynamic, fragment, text, bindProp, bindAttr } from './dom/dom.js'

// Componentes
export { define, c, render, renderApp } from './component/Component.js'

// Utilidades
export { HttpClient } from './core/httpClient.js'
export { persist } from './utils/persist.js'
export { logger } from './utils/logger.js'

// Router (no importa la tabla de rutas: los guards de la app pueden importar '@kit' sin ciclos)
export { navigate, replace, setQuery, goBack, goForward, url, currentPath, currentQuery } from './router/router.state.js'
export { registerRoutes, matchRoute, buildQueryString, generateUrl, getRouteByName } from './router/router.utils.js'
export { Link } from './router/Link.js'
