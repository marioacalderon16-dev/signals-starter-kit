/**
 * src/kit/config.js
 *
 * Configuración que usa el kit (no depende de src/app)
 */
const config = {
  // Nombre de la app: sufijo del título de cada página ("Mis tareas · nombre")
  name: import.meta.env.VITE_APP_NAME || 'signals-starter-kit'
}

export default config
