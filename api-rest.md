# API REST

Esta API permite gestionar productos y usuarios. Todas las rutas se sirven bajo el prefijo `/api` y utilizan JSON como formato de intercambio.

## Convenciones generales

- Las peticiones con cuerpo deben enviarse con el encabezado `Content-Type: application/json`.
- Los endpoints de listado devuelven una colección paginada.
- Las rutas que incluyen `{id}` requieren el identificador del recurso.
- Las operaciones `POST` y `PUT` devuelven el recurso creado o actualizado.

## Productos

Ruta base: `/api/products`

| Método | Ruta | Descripción | Respuesta exitosa |
| --- | --- | --- | --- |
| `GET` | `/api/products` | Obtiene una lista paginada de productos. | Lista paginada de productos |
| `GET` | `/api/products/{id}` | Obtiene un producto por su identificador. | Producto |
| `POST` | `/api/products` | Crea un producto. | Producto creado |
| `PUT` | `/api/products/{id}` | Actualiza un producto existente. | Producto actualizado |

### Producto de respuesta

```json
{
    "id": 451,
    "name": "Samsung Galaxy S26",
    "description": "Celular de alta gama",
    "price": 9000000
}
```

| Campo | Tipo | Descripción |
| --- | --- | --- |
| `id` | número | Identificador único del producto. |
| `name` | texto | Nombre comercial del producto. |
| `description` | texto | Descripción del producto. |
| `price` | número | Precio del producto. |

### Cuerpo de solicitud para crear o actualizar

```json
{
    "name": "Samsung Galaxy S26",
    "description": "Celular de alta gama",
    "price": 9000000
}
```

## Usuarios

Ruta base: `/api/users`

| Método | Ruta | Descripción | Respuesta exitosa |
| --- | --- | --- | --- |
| `GET` | `/api/users` | Obtiene una lista paginada de usuarios. | Lista paginada de usuarios |
| `GET` | `/api/users/{id}` | Obtiene un usuario por su identificador. | Usuario |
| `POST` | `/api/users` | Crea un usuario. | Usuario creado |
| `PUT` | `/api/users/{id}` | Actualiza un usuario existente. | Usuario actualizado |

### Usuario de respuesta

```json
{
    "id": 542,
    "name": "Ana Perez",
    "email": "ana.perez@example.com",
    "rol": "ADMIN"
}
```

| Campo | Tipo | Descripción |
| --- | --- | --- |
| `id` | número | Identificador único del usuario. |
| `name` | texto | Nombre del usuario. |
| `email` | texto | Dirección de correo electrónico del usuario. |
| `rol` | texto | Rol asignado: `ADMIN` o `USER`. |

### Cuerpo de solicitud para crear o actualizar

```json
{
    "name": "Ana Perez",
    "email": "ana.perez@example.com",
    "password": "una-contrasena-segura"
}
```

> La contraseña solo se envía en la solicitud; nunca se incluye en la respuesta.

