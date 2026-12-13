/**
 * src/app/config.js
 * 
 * Cargar configuración desde .env
 */

// Solo se empaqueta el campo version (Vite importa campos sueltos de un JSON)
import { version } from '../../package.json'
import kitConfig from '@kit/config.js'

const config = {
  name: kitConfig.name, // VITE_APP_NAME (el mismo que usa el router para los títulos)
  version: import.meta.env.VITE_APP_VERSION || version,
  mode: import.meta.env.MODE || 'development',
  apiUrl: import.meta.env.VITE_API_URL || '',
  apiTimeout: Number(import.meta.env.VITE_API_TIMEOUT) || 0
}

export default config
