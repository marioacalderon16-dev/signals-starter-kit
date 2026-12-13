/**
 * src/app/index.js
 *
 * Registra los componentes de la app: App, las páginas y los componentes.
 * Cada archivo se registra a sí mismo con define(); aquí solo se importan.
 * Se excluyen los tests y los *.lazy.js (se cargan bajo demanda con `load` en la ruta).
 */

import './App.js'

import.meta.glob(
  ['./pages/**/*.js', './components/**/*.js', '!./**/*.test.js', '!./**/*.lazy.js'],
  { eager: true }
)
