# Contact Book

Demo de React + TypeScript + Vite: una agenda de contactos. Sirve para ver cómo un tipo recorre el estado, las props y el formulario.

## Instalación

Desde la carpeta `front_react_ts`:

```bash
npm install
npm run dev
```

La app queda en [http://localhost:5173](http://localhost:5173).

Otros scripts:

```bash
npm run build   # comprueba TypeScript y, si pasa, genera la build
npm run preview # sirve la build
npm run lint
```

`npm run build` ejecuta primero `tsc -b`. Si TypeScript encuentra un error, el comando se corta y no se genera la aplicación. El mismo error ya se ve antes en el editor, subrayado en rojo, sin guardar ni recargar.

`npm run dev` sigue sirviendo la página aunque haya errores de tipo: Vite quita los tipos y no los comprueba. Para confirmar un fallo de las pruebas de abajo, mira el editor o lanza `npm run build`.

## Orden de carpetas

```text
front_react_ts/
├── index.html              # página que carga la app
├── src/
│   ├── main.tsx            # arranque: createRoot y <App />
│   ├── App.tsx             # estado de la lista y composición
│   ├── types.ts            # tipo Contact
│   ├── data.ts             # contactos iniciales
│   ├── index.css           # estilos
│   └── components/
│       ├── Form.tsx        # alta de un contacto
│       ├── Card.tsx        # tarjeta de un contacto
│       └── Footer.tsx
```

`App` guarda la lista. `Form` crea un contacto y se lo entrega a `App`. `Card` solo pinta el contacto que recibe.

## Sobre qué va la demo

Hay dos contactos de ejemplo. El formulario añade otro: nombre, apellidos, teléfono fijo, móvil y URL de la foto. Cada alta se muestra como una tarjeta.

Los datos no se guardan al recargar. El objetivo es el tipado en React, no la persistencia.

## Partes importantes de TypeScript

### El modelo: `src/types.ts`

`Contact` describe un contacto. `phone` es una tupla de dos números: el primero es el fijo y el segundo el móvil. El orden forma parte del tipo.

```ts
export type Contact = {
  id: number
  fname: string
  surname: string
  phone: [home: number, mobile: number]
  picture: string
}
```

En `Card` se separan con desestructuración:

```ts
const [home, mobile] = contact.phone
```

### Estado tipado: `src/App.tsx`

`useState<Contact[]>` dice que la lista solo puede contener contactos. `addContact` solo acepta un `Contact`, y el `key` de cada tarjeta es `contact.id`.

```ts
const [contacts, setContacts] = useState<Contact[]>(initialContacts)

function addContact(contact: Contact) {
  setContacts((current) => [...current, contact])
}
```

### Props y callback: `src/components/Form.tsx`

`Form` no guarda la lista. Recibe una función y la llama al enviar.

```ts
type FormProps = {
  onCreate: (contact: Contact) => void
}
```

El evento del formulario es `FormEvent<HTMLFormElement>`. Con eso, `event.currentTarget` es el `<form>`. Los valores se leen con `FormData` y los teléfonos se convierten a `number` antes de construir el `Contact`. Si un teléfono no es un número, no se crea el contacto.

### Props de la tarjeta: `src/components/Card.tsx`

```ts
type CardProps = {
  contact: Contact
}

export function Card({ contact }: CardProps) {
```

La tarjeta no puede recibir un objeto a medias: tiene que ser un `Contact`.

### Imports de tipos

Los tipos se importan con `import type` (o `import { type ... }`). Así TypeScript sabe que solo existen en compilación y no van al JavaScript final.

```ts
import type { Contact } from './types'
import { type FormEvent } from 'react'
```

## Pruebas del funcionamiento de TypeScript en la app

Haz cada cambio, mira el error en el editor y deshazlo antes de pasar a la siguiente. El aviso sale al escribir, sin recargar el navegador. Con el error todavía en el código, `npm run build` termina en fallo. `npm run dev` sigue en marcha.

### 1. Falta un campo

En `src/components/Form.tsx`, borra `picture` del objeto que se pasa a `onCreate`:

```ts
onCreate({
  id: Date.now(),
  fname,
  surname,
  phone: [home, mobile],
})
```

Falta `picture` en el `Contact`. En JavaScript la tarjeta se crearía igual y la imagen saldría rota al pintar.

### 2. El teléfono en el orden equivocado

En ese mismo objeto, deja un solo número o mete un texto:

```ts
phone: [home]
phone: [String(home), mobile]
```

La tupla `[home: number, mobile: number]` exige dos números.

En `src/components/Card.tsx` puedes seguir con esto:

```ts
const [home, mobile, extra] = contact.phone
```

`extra` no existe: la tupla tiene longitud 2.

### 3. Un dato inicial mal puesto

En `src/data.ts`, cambia el `id` de Marie:

```ts
id: '1',
```

El archivo de datos también está comprobado. El fallo no espera a que alguien abra la ficha.

### 4. La tarjeta pide un contacto, no la lista

En `src/App.tsx`:

```tsx
<Card contact={contacts} />
```

`contacts` es `Contact[]` y `Card` pide un `Contact`. Luego prueba a quitar la prop:

```tsx
<Card />
```

Falta `contact`. Ese es el contrato de las props.

### 5. Un nombre que no está en el tipo

En `src/components/Card.tsx`, escribe `contact.` y espera el autocompletado: `id`, `fname`, `surname`, `phone`, `picture`. Después escribe `contact.email` o `contact.firstName`. La propiedad no existe.

### 6. El estado vacío se queda en `never[]`

En `src/App.tsx`, sustituye la línea del estado por:

```ts
const [contacts, setContacts] = useState([])
```

`[]` se infiere como `never[]`, y meter `initialContacts` falla. Vuelve a poner `useState<Contact[]>(initialContacts)` y el error desaparece.

### 7. El formulario no tiene `.fname`

Dentro de `handleSubmit` en `src/components/Form.tsx`, antes de `FormData`:

```ts
const fname2 = event.currentTarget.fname
```

`currentTarget` es un `HTMLFormElement` y no tiene `fname`. Por eso los valores se leen con `FormData`.

### 8. Un campo opcional

Añade en `Contact`, dentro de `src/types.ts`:

```ts
email?: string
```

Y en `src/components/Card.tsx`:

```tsx
<p>{contact.email.toLowerCase()}</p>
```

`email` puede ser `undefined`. TypeScript no deja llamar a `toLowerCase` hasta comprobarlo:

```tsx
{contact.email ? <p>{contact.email.toLowerCase()}</p> : null}
```

Esta prueba se parece a lo que aparece al consumir una API: un campo que a veces no viene.
