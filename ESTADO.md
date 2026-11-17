# signals-starter-kit

## Ahora
Versión 2.4.0 publicada (runWithOwner, radios con bind:value, más exportaciones en '@kit') y documentada en README y tutoriales.

## Pendientes

## Ideas

## Cambios
- 2026-11-07 Docs: novedades de la 2.3.1 y 2.4.0 en README y tutoriales
- 2026-11-07 Versión 2.4.0: runWithOwner, radios con bind:value, config.apiUrl/apiTimeout y más exportaciones en '@kit'
- 2026-11-07 Versión 2.3.1: computed solo avisa si su valor cambia
- 2026-11-07 Versión 2.3.0: on() para eventos de document o window con limpieza automática
- 2026-10-23 Versión 2.2.0: Dynamic, Show con valor y keyed, Link reactivo y SVG en h()
- 2026-10-04 Docs: README y tutorial del panel alineados con la 2.1.0
- 2026-10-02 Versión 2.1.0: debounced, setQuery y buildQueryString en '@kit'
- 2026-10-02 Versión 2.0.0: rutas registradas con registerRoutes (elimina el ciclo de importación)
- 2026-10-02 '@kit' como punto de entrada único y API pública en inglés; tutoriales y recetas migrados
- 2026-10-02 Tests independientes del orden; test del orden de exportación de '@kit'
- 2026-10-02 dom: anclas estables en hijos reactivos y For; bind numérico y select

## Uso
- `npm install`, `cp .env.example .env`, `npm run dev` (http://localhost:4321)
- `npm test` / `npm run test:watch`
- `npm run build` (sale en `dist/`), `npm run preview`
- `npm run new page|component|feature <Nombre>`: generador (scripts/new.js)
- Configuración: `.env` (plantilla `.env.example`), `vite.config.js`, `src/config/`
- Detalle en [README.md](README.md), [CHANGELOG.md](CHANGELOG.md) y `docs/`
