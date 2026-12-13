# Changelog

## 3.0.0

El framework y la aplicación se separan: `src/kit/` es el kit (no se toca) y `src/app/` es tu código. El kit no importa nada de la app, así que actualizarlo es reemplazar `src/kit/`.

### Cambiado (incompatible)

- **Nueva estructura de carpetas:**

  | Antes (2.x) | Ahora (3.0) |
  |---|---|
  | `src/kit.js` | `src/kit/index.js` |
  | `src/core/`, `src/features/dom/`, `src/features/router/` | `src/kit/core/`, `src/kit/dom/`, `src/kit/router/` |
  | `src/components/Component.js`, `Router.js` | `src/kit/component/`, `src/kit/router/` |
  | `src/shared/utils/`, `src/shared/devtools/` | `src/kit/utils/`, `src/kit/devtools/` |
  | `src/features/router/routes.config.js` | `src/app/routes.js` |
  | `src/config/app.js` | `src/app/config.js` |
  | `src/components/App.js`, `index.js` | `src/app/App.js`, `src/app/index.js` |
  | `src/components/pages/` | `src/app/pages/` |
  | `src/components/<carpeta>/`, `src/features/<carpeta>/` | `src/app/components/<carpeta>/`, `src/app/features/<carpeta>/` |

- **Alias:** `@components`, `@features` y el nuevo `@pages` apuntan dentro de `src/app/`; `@app` es `src/app/`. Se eliminan `@core` y `@shared`: los módulos internos están en `@kit/…` (`@kit/core/signal.js`).
- **`generateUrl` y `getRouteByName` se importan de `'@kit'`** y usan las rutas registradas. `src/app/routes.js` solo exporta `routes`.
- **El componente `Router` lo registra el kit** al importar `'@kit'`; `src/app/index.js` registra `App`, las páginas y los componentes.
- **Las rutas diferidas** del generador usan `load: () => import('@pages/X.lazy.js')`.

### Añadido

- **`logger`** en `'@kit'`.
- **Test de frontera:** falla si un archivo de `src/kit/` importa algo de `src/app/`.
- **[Tutorial paso a paso](docs/TUTORIAL.md):** 15 pasos cortos para aprender el kit.

### Migrar desde la 2.x

1. Copia `src/kit/`, `src/main.js`, `src/app/index.js` y `vite.config.js` (alias) de la 3.0.
2. Mueve tus archivos según la tabla: páginas a `src/app/pages/`, componentes a `src/app/components/`, estado a `src/app/features/`, rutas a `src/app/routes.js` y config a `src/app/config.js`.
3. Cambia `import { generateUrl } from '@features/router/routes.config.js'` por `import { generateUrl } from '@kit'`, y `@components/pages/` por `@pages/` en los `load` de las rutas.
4. Sustituye los imports de `@core/…` y `@shared/…` por `'@kit'` (o `@kit/…`).
5. `npm test` y `npm run build`.

## 2.4.0

Mejoras encontradas al usar el kit en formularios, modales y proyectos propios. Todas son compatibles: actualizar no requiere tocar nada.

### Añadido

- **`runWithOwner(owner, fn)`** (en `'@kit'`): ejecuta `fn` bajo un dueño guardado con `getOwner()`, para crear effects en callbacks asíncronos que se liberen con ese dueño.
- **`bind:value` en grupos de radio**: todos los radios comparten un signal; queda marcado el que tiene su `value` y, al marcar otro, el signal recibe su `value`.
- **Más exportaciones en `'@kit'`**: `bindProp`, `bindAttr`, `goBack`, `goForward` y `matchRoute`, que antes había que importar de su módulo.
- **`config.apiUrl` y `config.apiTimeout`**, leídos de `VITE_API_URL` y `VITE_API_TIMEOUT`.

### Cambiado

- **`config.version`** toma por defecto la versión de `package.json` en lugar de un valor fijo.
- **Tests del Router independientes de la app**: usan sus propias rutas y el nombre de `config`, así que ya no fallan al cambiar `.env`, las rutas o la página de inicio.

## 2.3.1

Corrección de rendimiento. Es compatible: actualizar no requiere tocar nada.

### Corregido

- **`computed` solo avisa si su valor cambia**: si una fuente cambia pero el `computed` da el mismo resultado, ya no vuelve a correr los effects ni los `computed` que dependen de él. Antes, en una lista donde cada fila lee la misma señal (por ejemplo, estrellas de favoritos), se actualizaban todas las filas en vez de solo la afectada.

## 2.3.0

Un helper nuevo para eventos globales. Es compatible: actualizar no requiere tocar nada.

### Añadido

- **`on(target, evento, handler, opciones?)`** (en `'@kit'`): escucha eventos de `document`, `window` o cualquier otro objetivo y quita el listener solo al desmontar. Ver "Eventos de document o window" en el README.

## 2.2.0

Cuatro mejoras que quitan rodeos habituales. Todas son compatibles: actualizar no requiere tocar nada.

### Añadido

- **Función como hijo de `h()`** y **`Dynamic(fn)`** (en `'@kit'`): `h('div', {}, () => Vista(datos.get()))` rehace la vista cuando cambia lo que lee y libera sus effects y `onCleanup` en cada cambio y al desmontar. Recomendado en lugar de `computed(() => h(...))` como hijo: los effects de un `computed` son de quien lo lea primero, y si lo lee un handler quedan vivos para siempre. Ver "Vista que se rehace" en el README.
- **`Show` pasa el valor a la vista**: `Show(usuario, (u) => …)` recibe una función que lee el valor actual. Nueva opción **`{ keyed: true }`**: reconstruye cuando llega otro valor (otro objeto, otro id) y la vista lo recibe directo. Ver "Mostrar u ocultar" en el README.
- **`Link` con `to` y `className` reactivos**: aceptan un valor, un signal/`computed` o una función; el enlace se actualiza sin reconstruirse. La precarga (`prefetch`) va ahora una vez por destino.
- **SVG en `h()`**: `svg`, `path`, `circle`, `g`, `text`, `use`… se crean como SVG; las etiquetas compartidas con HTML se piden con prefijo (`'svg:a'`, `'svg:title'`). `className` va al atributo `class` y el resto son atributos (`viewBox`, `stroke-width`…). Ver "Íconos y gráficos" en el README.

### Cambiado

- Una función como hijo de `h()` antes se pintaba como el texto de su código; ahora es una vista reactiva.
- Un `className` reactivo con valor `null` o `undefined` deja la clase vacía (antes escribía `"null"` o `"undefined"`).

## 2.1.0

Funciones nuevas y un ajuste de comportamiento en `buildQueryString` (ver "Cambiado"). Para la mayoría de proyectos, actualizar no requiere tocar nada.

### Añadido

- **`debounced(fuente, ms)`** (en `'@kit'`): un signal que toma el valor de la fuente cuando esta lleva `ms` sin cambiar. Con `resource`, una búsqueda mientras se escribe hace una sola petición. Ver "Esperar a que el usuario pare de escribir" en el README.
- **`setQuery(params, { replace })`** (en `'@kit'`): cambia la query de la ruta actual combinándola con la existente; `null`, `undefined` o `''` quitan un parámetro. No navega si la URL no cambia. Si la ruta tiene un `title` que depende de `query`, se actualiza. Ver "La query como estado" en el README.
- **`buildQueryString`** ahora también se exporta desde `'@kit'` (antes había que importarlo de `@features/router/router.utils.js`, que sigue funcionando).

### Cambiado

- `buildQueryString` omite los valores `null`, `undefined` y `''`: `{ q: '' }` da `''` en vez de `'?q='`. `0` y `false` se mantienen. Si dependías de `?q=` vacío en la URL, construye esa URL a mano.

## 2.0.0

Versión mayor: **un cambio incompatible**, con migración de una línea.

### Cambio incompatible: las rutas se registran en `main.js`

Hasta la 1.x, el router importaba `src/features/router/routes.config.js` por su cuenta. Eso creaba un ciclo de importación cuando un guard de la app (o algo que este use, como el estado de la sesión) importaba `'@kit'`:

```
routes.config.js → guard → '@kit' → router → routes.config.js
```

Desde la 2.0, el router **no importa** `routes.config.js`: las rutas se registran al arrancar, con `registerRoutes`.

#### Cómo migrar

En `src/main.js`, antes de `renderApp(...)`:

```js
// Antes (1.x)
import { renderApp } from '@components/Component.js'

renderApp('App', appContainer)
```

```js
// Después (2.0)
import { renderApp, registerRoutes } from '@kit'
import { routes } from '@features/router/routes.config.js'

registerRoutes(routes)
renderApp('App', appContainer)
```

En los **tests** que montan el `Router` (o usan `matchRoute`/`Link` con prefetch), registra también las rutas: `registerRoutes(routes)`, o una tabla de prueba `registerRoutes([...])`.

> ⚠️ Si tus tests simulaban rutas con `vi.mock('…/routes.config.js', …)`, ese mock **deja de tener efecto sin dar error** (el router ya no importa ese archivo). Sustitúyelo por `registerRoutes([...])` con tu tabla de prueba:
>
> ```js
> // Antes (1.x)
> vi.mock('@features/router/routes.config.js', () => ({ routes: [{ path: '/', component: 'Inicio' }] }))
>
> // Después (2.0)
> import { registerRoutes } from '@kit'
> registerRoutes([{ path: '/', component: 'Inicio' }])
> ```

#### ¿Me afecta?

Te afecta si actualizas un proyecto creado con la 1.x. Lo notarás porque:

- la página muestra **"No hay rutas registradas: añade registerRoutes(routes)…"** en lugar de tu app;
- la consola muestra el aviso `[ROUTER] No hay rutas registradas…` con la línea exacta que falta;
- o tus tests que usaban `vi.mock` de `routes.config.js` empiezan a fallar con ese mismo mensaje.

Lo que **no** cambia: `routes.config.js` se escribe igual (mismo formato de rutas, guards, `load`, `title`, `layout`…) y `generateUrl` sigue exportándose desde ahí.

#### Ventajas

- Los guards y el estado que usan pueden importar `'@kit'` sin restricciones: desaparece la regla de "importar del núcleo".
- El orden de las exportaciones de `src/kit.js` ya no importa.

### Añadido

- `registerRoutes(routes)` en `'@kit'`. Lanza `TypeError` si no recibe un array. Guarda la referencia al array (no una copia).
- Las rutas registradas **después** de montar el `Router` se aplican al momento, sin esperar a navegar (el registro es reactivo).
- Aviso en consola y mensaje en pantalla cuando no hay rutas registradas.
- `CHANGELOG.md` (este archivo).

### Retirado

- La regla "lo que importa `routes.config.js` debe importar del núcleo (`@core/…`), no de `'@kit'`": ya no hace falta. Los guards, el estado que usan y las plantillas de `npm run new` importan de `'@kit'`.
- El orden especial de las exportaciones de `src/kit.js` (ya no importa).

## 1.x

Última versión 1.x: etiqueta **`v1.0.0`** (signals, componentes, router con guards/lazy/layout, `For`, `Show`, `resource`, `bind:value`, `Link`, devtools, generador `npm run new` y punto de entrada `'@kit'`).

Si necesitas empezar un proyecto con la 1.x:

```bash
npx degit marioacalderon16-dev/signals-starter-kit#v1.0.0 mi-app
```
