// @vitest-environment node
import { describe, it, expect, vi } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'

// Archivos del kit (sin tests): ninguno puede importar módulos de la app
const archivosDelKit = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? archivosDelKit(path.join(dir, e.name))
    : e.name.endsWith('.js') && !e.name.endsWith('.test.js') ? [path.join(dir, e.name)] : []
)

describe('registerRoutes (el kit no importa la tabla de rutas de la app)', () => {
  it('ningún archivo de src/kit importa de src/app: no puede haber ciclo de importación', () => {
    for (const archivo of archivosDelKit(path.resolve('src/kit'))) {
      const codigo = fs.readFileSync(archivo, 'utf8')
      // Solo sentencias import reales (el aviso de migración menciona el import dentro de un texto)
      expect(codigo, archivo).not.toMatch(/^\s*import\s[^'"]*?from\s+['"](@app|@components|@features|@pages|@\/app|[^'"]*\/app\/)/m)
      expect(codigo, archivo).not.toMatch(/import\(\s*['"](@app|@components|@features|@pages|@\/app|[^'"]*\/app\/)/)
    }
  })

  it('matchRoute usa las rutas registradas y registerRoutes las reemplaza', async () => {
    vi.resetModules()
    const { registerRoutes, matchRoute } = await import('./router.utils.js')
    registerRoutes([{ path: '/a', component: 'A' }])
    expect(matchRoute('/a')?.component).toBe('A')
    registerRoutes([{ path: '/b', component: 'B' }])
    expect(matchRoute('/a')).toBeNull()
    expect(matchRoute('/b')?.component).toBe('B')
  })

  it('sin rutas registradas avisa una sola vez con la solución', async () => {
    vi.resetModules()
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const { matchRoute } = await import('./router.utils.js')
    expect(matchRoute('/')).toBeNull()
    expect(matchRoute('/otra')).toBeNull()
    expect(warn).toHaveBeenCalledTimes(1)
    expect(String(warn.mock.calls[0].join(' '))).toMatch(/registerRoutes/)
  })

  it('el aviso vuelve a salir si, tras registrar rutas, se registra una tabla vacía', async () => {
    vi.resetModules()
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const { registerRoutes, matchRoute } = await import('./router.utils.js')
    matchRoute('/')
    registerRoutes([{ path: '/a', component: 'A' }])
    registerRoutes([])
    matchRoute('/')
    expect(warn).toHaveBeenCalledTimes(2)
  })

  it('registerRoutes exige un array', async () => {
    const { registerRoutes } = await import('./router.utils.js')
    expect(() => registerRoutes({ path: '/' })).toThrow(TypeError)
  })

})
