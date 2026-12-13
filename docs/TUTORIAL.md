# Tutorial paso a paso

Una idea por paso. Cada paso deja algo funcionando. Al final tendrás una app de notas con rutas, estado compartido, datos de una API y tests.

Requisito: Node.js `^20.19.0` o `>=22.12.0`.

---

## Paso 1. Instalar

```bash
npx degit marioacalderon16-dev/signals-starter-kit mi-app
cd mi-app
npm install
cp .env.example .env
npm run dev
```

Abre http://localhost:4321. Deja el servidor en marcha.

---

## Paso 2. Dónde va cada cosa

```
src/
├── main.js            arranque: une el kit con la app
├── kit/               el framework (no se toca)
└── app/               tu aplicación
    ├── App.js         componente raíz
    ├── routes.js      tabla de rutas
    ├── config.js      configuración leída de .env
    ├── pages/         una página por ruta
    ├── components/    componentes (se registran solos)
    └── features/      estado y lógica, sin DOM
```

Regla: tu código va en `src/app/`; la lógica en `features/`, lo visual en `pages/` y `components/`. Todo se importa de `'@kit'`.

---

## Paso 3. Signal: un valor que avisa

```js
import { signal } from '@kit'

const contador = signal(0)

contador.get()   // 0
contador.set(1)  // avisa a quien lo use
```

Regla: `set()` con el mismo objeto no avisa. Para arrays y objetos, crea uno nuevo:

```js
lista.set([...lista.get(), nuevo])   // bien
lista.get().push(nuevo)              // no avisa
```

---

## Paso 4. Computed y effect

```js
import { signal, computed, effect } from '@kit'

const precio = signal(10)
const cantidad = signal(3)

const total = computed(() => precio.get() * cantidad.get())  // se recalcula solo

effect(() => console.log('Total:', total.get()))  // se ejecuta cada vez que cambia
```

- `computed`: un valor derivado.
- `effect`: una acción al cambiar algo. Úsalo poco; casi siempre basta con pasar el signal a la vista.

---

## Paso 5. Crear elementos con `h()`

```js
import { h, signal } from '@kit'

const nombre = signal('Ana')

h('p', { className: 'text-lg' }, 'Hola, ', nombre)
```

`h(etiqueta, atributos, ...hijos)`. Si pasas un signal o un `computed`, solo ese texto o atributo se actualiza.

Eventos: `onClick`, `onInput`, `onSubmit`…

---

## Paso 6. Componentes

Crea `src/app/components/notas/Saludo.js`:

```js
import { define, h } from '@kit'

define('Saludo', ({ nombre }) =>
  h('p', {}, `Hola, ${nombre}`)
)
```

Úsalo en cualquier sitio:

```js
import { c } from '@kit'

c('Saludo', { nombre: 'Ana' })
```

- No hace falta importar el archivo: todo lo que está en `src/app/components/` y `src/app/pages/` se registra solo.
- El componente se ejecuta **una vez**. No leas `.get()` en su cuerpo para pintar: pasa el signal a `h()`.

---

## Paso 7. La primera página

```bash
npm run new page Notas
```

Crea `src/app/pages/NotasPage.js` y la ruta `/notas`. Abre http://localhost:4321/notas.

---

## Paso 8. Estado compartido

```bash
npm run new feature notas
```

Sustituye el contenido de `src/app/features/notas/notas.state.js`:

```js
import { signal, computed, persist } from '@kit'

export const notas = signal([])          // [{ id, texto }]
persist('notas', notas)                  // se guarda en localStorage

export const total = computed(() => notas.get().length)

export const agregar = (texto) =>
  notas.set([...notas.get(), { id: crypto.randomUUID(), texto }])

export const eliminar = (id) =>
  notas.set(notas.get().filter(n => n.id !== id))

export const buscar = (id) => notas.get().find(n => n.id === id)
```

Regla: el estado y sus acciones viven juntos en un `*.state.js`. Los componentes solo los usan.

---

## Paso 9. Formulario con `bind:value`

Crea `src/app/components/notas/NuevaNota.js`:

```js
import { define, h, signal } from '@kit'
import { agregar } from '@features/notas/notas.state.js'

define('NuevaNota', () => {
  const texto = signal('')

  return h('form', {
    className: 'flex gap-2',
    onSubmit: (e) => {
      e.preventDefault()
      if (!texto.get().trim()) return
      agregar(texto.get().trim())
      texto.set('')
    }
  },
    h('input', { 'bind:value': texto, className: 'flex-1 rounded border-slate-300' }),
    h('button', { className: 'rounded bg-slate-900 px-4 text-white' }, 'Añadir')
  )
})
```

`'bind:value': texto` enlaza input y signal en los dos sentidos.

---

## Paso 10. Listas y condiciones: `For` y `Show`

Crea `src/app/components/notas/ListaNotas.js`:

```js
import { define, h, For, Show, Link } from '@kit'
import { notas, eliminar } from '@features/notas/notas.state.js'

define('ListaNotas', () =>
  h('div', {},
    Show(() => notas.get().length === 0, () =>
      h('p', { className: 'text-slate-400' }, 'Sin notas.')
    ),
    h('ul', {},
      For(notas, n => n.id, n =>
        h('li', { className: 'flex justify-between py-1' },
          Link({ to: `/notas/${n.id}` }, n.texto),
          h('button', { onClick: () => eliminar(n.id) }, 'Eliminar')
        )
      )
    )
  )
)
```

- `For(lista, clave, render)`: una fila por elemento; solo repinta las que cambian.
- `Show(condición, vista)`: muestra la vista cuando la condición es verdadera.

Monta todo en `src/app/pages/NotasPage.js`:

```js
import { define, h, c, computed } from '@kit'
import { total } from '@features/notas/notas.state.js'

define('NotasPage', () =>
  h('main', { className: 'mx-auto max-w-md space-y-4 p-6' },
    h('h1', { className: 'text-2xl font-bold' }, 'Notas'),
    h('p', {}, computed(() => `${total.get()} nota(s)`)),
    c('NuevaNota'),
    c('ListaNotas')
  )
)
```

Comprueba: añadir, eliminar y recargar (las notas siguen ahí).

---

## Paso 11. Rutas con parámetros

En `src/app/routes.js`, añade al array `routes`:

```js
{ path: '/notas/:id', component: 'NotaPage', name: 'nota', title: 'Nota' }
```

Crea `src/app/pages/NotaPage.js`:

```js
import { define, h, Link } from '@kit'
import { buscar } from '@features/notas/notas.state.js'

define('NotaPage', ({ params }) => {
  const nota = buscar(params.id)

  return h('main', { className: 'mx-auto max-w-md space-y-4 p-6' },
    Link({ to: '/notas' }, '← Volver'),
    h('p', {}, nota ? nota.texto : 'No existe.')
  )
})
```

| Quieres… | Usa |
|---|---|
| Un enlace | `Link({ to: '/ruta' }, 'texto')` |
| Navegar desde código | `navigate('/ruta')` |
| Un parámetro `:id` | `props.params.id` |
| Leer `?filtro=x` | `currentQuery.get().filtro` |

---

## Paso 12. Datos de una API

```js
import { define, h, For, Show, resource, HttpClient } from '@kit'

const api = new HttpClient({ baseUrl: 'https://jsonplaceholder.typicode.com', timeout: 5000 })

define('Usuarios', () => {
  const usuarios = resource((_, { signal }) => api.get('/users', {}, { signal }))

  return h('div', {},
    Show(usuarios.loading, () => h('p', {}, 'Cargando…')),
    Show(usuarios.error, () => h('p', {}, 'Error al cargar.')),
    h('ul', {}, For(() => usuarios.data.get() ?? [], u => u.id, u => h('li', {}, u.name)))
  )
})
```

`resource` da `loading`, `data`, `error` y `refetch()`. La petición se cancela sola si sales de la página.

---

## Paso 13. Limpieza al salir

Lo que el componente enciende fuera de su DOM se debe apagar al desmontar.

```js
import { on, onCleanup, navigate } from '@kit'

// Eventos de window o document: se quitan solos
on(window, 'keydown', (e) => { if (e.key === 'Escape') navigate('/notas') })

// Cualquier otra cosa: registra la limpieza
const id = setInterval(tick, 1000)
onCleanup(() => clearInterval(id))
```

---

## Paso 14. Tests

Edita `src/app/features/notas/notas.test.js`:

```js
import { describe, it, expect, beforeEach } from 'vitest'
import { notas, total, agregar, eliminar } from './notas.state.js'

describe('notas', () => {
  beforeEach(() => notas.set([]))

  it('agrega y elimina', () => {
    agregar('Hola')
    expect(total.get()).toBe(1)
    eliminar(notas.get()[0].id)
    expect(total.get()).toBe(0)
  })
})
```

```bash
npm test
```

El estado se prueba sin DOM porque vive en `features/`.

---

## Paso 15. Publicar

```bash
npm run build
```

Sube `dist/` a cualquier hosting estático y activa el *SPA fallback* (servir `index.html` en todas las rutas).

---

## Reglas para recordar

1. Tu código en `src/app/`: lógica en `features/`, vista en `pages/` y `components/`.
2. Importa todo de `'@kit'`.
3. Nunca mutes: crea arrays y objetos nuevos.
4. No leas `.get()` en el cuerpo de un componente; pasa el signal o un `computed` a `h()`.
5. Listas con `For`, condiciones con `Show`, inputs con `bind:value`.
6. Lo que enciendes fuera del DOM, lo apagas con `on()` u `onCleanup`.

Siguiente: [Inicio rápido](QUICKSTART.md) (más detalle), [Recetas](RECETAS.md) y [Tutorial del panel](TUTORIAL-PANEL.md).
