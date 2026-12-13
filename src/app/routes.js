/**
 * src/app/routes.js
 *
 * Tabla de rutas de la aplicación. main.js la registra con registerRoutes(routes).
 * Cada ruta define un path y el componente a renderizar.
 * Para generar la URL de una ruta por su nombre: generateUrl('nombre', params) de '@kit'.
 */
export const routes = [
  {
    path: '/',
    component: 'InitialPage',
    name: 'initial'
  }
]
