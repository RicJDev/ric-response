# Ric Response

Necesitaba algo como esto:

```json
{
  "success": true,
  "message": "users fetched",
  "data": [
    { "id": 1, "name": "Juan" },
    { "id": 2, "name": "Luis" },
  ],
  "pagination": {
    "page": 1,
    "size": 2,
    "totalPages": 1,
    "totalItems": 2,
  }
}
```

Y esto:

```json
{
  "success": false,
  "message": "invalid credentials",
  "data": null,
  "error": {
    "code": "Unauthorized",
    "timestamp": "2026-12-26T00:38:24.161Z"
  }
}
```

Y me hice esta librería.

## Instalación

```bash
pnpm add ric-response
```

Como usa Express por debajo, necesitas tenerlo instalado.

## Uso

### Con Express

Le pongo el middleware y ya tengo `res.success` y `res.fail` disponibles:

```ts
import express from 'express'
import { envelope } from 'ric-response'

const app = express()
app.use(envelope)

app.get('/users', (req, res) => {
  res.success({
    message: 'users fetched',
    data: [
      { id: 1, name: 'Juan' },
      { id: 2, name: 'Luis' },
    ],
    pagination: {
      page: 1,
      size: 2,
      totalItems: 2,
      totalPages: 1,
    },
  })
})

app.post('/login', (req, res) => {
  res.fail({ status: 401, message: 'invalid credentials' })
})
```

`status` es opcional en los dos, por defecto `200` en `success` y `400` en `fail`. El `message` también, por defecto `"Ok"` en `success`.

Ojo que si mandas `pagination`, `data` tiene que ser un array.

### Sin Express

Si solo quiero el envelope, uso `success` y `fail` directo:

```ts
import { success, fail } from 'ric-response'

success('users fetched', [{ id: 1, name: 'Juan' }], {
  page: 1,
  size: 1,
  totalItems: 1,
  totalPages: 1,
})

fail(401, 'invalid credentials')
```

Y listo, las respuestas salen con la forma de arriba.
