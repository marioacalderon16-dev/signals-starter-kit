import { describe, it, expect } from 'vitest'
import * as kit from '@kit'
import * as signal from './core/signal.js'
import { resource } from './core/resource.js'
import { debounced } from './core/debounced.js'
import { on } from './core/on.js'
import { HttpClient } from './core/httpClient.js'
import * as dom from './dom/dom.js'
import * as componentes from './component/Component.js'
import * as router from './router/router.state.js'
import { Link } from './router/Link.js'
import { registerRoutes, buildQueryString } from './router/router.utils.js'
import { persist } from './utils/persist.js'

describe("punto de entrada único '@kit'", () => {
  it('reexporta la API pública (los mismos objetos, no copias)', () => {
    const esperado = {
      signal: signal.signal, computed: signal.computed, effect: signal.effect, untrack: signal.untrack,
      createRoot: signal.createRoot, onCleanup: signal.onCleanup, getOwner: signal.getOwner,
      getStats: signal.getStats, Batch: signal.Batch,
      resource, debounced, on, HttpClient, persist,
      h: dom.h, For: dom.For, Show: dom.Show, fragment: dom.fragment, text: dom.text,
      define: componentes.define, c: componentes.c, render: componentes.render, renderApp: componentes.renderApp,
      Link, navigate: router.navigate, replace: router.replace, url: router.url,
      currentPath: router.currentPath, currentQuery: router.currentQuery, registerRoutes,
      setQuery: router.setQuery, buildQueryString
    }
    for (const [nombre, valor] of Object.entries(esperado)) {
      expect(kit[nombre], nombre).toBe(valor)
    }
  })
})

it("'@kit' exporta los helpers añadidos en la 2.4.0", async () => {
  const kit = await import('@kit')
  for (const n of ['bindProp', 'bindAttr', 'goBack', 'goForward', 'matchRoute', 'runWithOwner']) {
    expect(typeof kit[n]).toBe('function')
  }
})

it("'@kit' exporta generateUrl, getRouteByName y logger desde la 3.0.0", async () => {
  const kit = await import('@kit')
  expect(typeof kit.generateUrl).toBe('function')
  expect(typeof kit.getRouteByName).toBe('function')
  expect(typeof kit.logger.warn).toBe('function')
})
