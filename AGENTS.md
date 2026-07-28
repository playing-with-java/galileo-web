# AGENTS.md

Instrucciones para agentes de codificación que trabajen en **Galileo Web**.

## Resumen del proyecto

Frontend en **Angular 22** con **Tailwind CSS 4** para administrar productos y usuarios contra la API REST de Galileo (`../galileo`). Incluye autenticación JWT, CRUD paginado, interceptores HTTP y un mock en memoria activo por defecto en desarrollo.

Documentación para humanos: [README.md](./README.md). Contrato de la API: [api-rest.md](./api-rest.md).

## Stack

| Área | Tecnología |
| --- | --- |
| Framework | Angular 22 (standalone, signals, control flow `@if`/`@for`) |
| Estilos | Tailwind CSS v4 vía PostCSS (`src/styles.css`, `.postcssrc.json`) |
| HTTP | `@angular/common/http` con interceptores funcionales |
| Tests | Vitest + Angular Testing (`ng test`) |
| Lint / formato | ESLint + Prettier |

**Node.js:** `v22.22.3+`, `v24.15.0+` o `v26.0.0+`. **npm** 10+.

## Comandos

Ejecutá estos comandos desde la raíz del repositorio:

```bash
npm install          # instalar dependencias
npm start            # servidor de desarrollo (http://localhost:4200)
npm run build        # build de producción
npm test             # tests unitarios (Vitest, sin watch)
npm run test:coverage
npm run lint         # ESLint
npm run format:check # verificar Prettier
npm run format       # aplicar Prettier
```

**Definición de hecho:** los cambios deben pasar `npm run lint`, `npm run format:check` y `npm test`. Si tocás lógica de servicios HTTP, agregá o actualizá tests con `HttpTestingController`.

## Estructura

```
src/
├── app/
│   ├── core/           # auth, interceptores, modelos de API
│   ├── features/       # login, productos, usuarios (pages, services, routes)
│   └── shared/         # layout (app-shell) y validadores
└── environments/       # apiBaseUrl, mockEnabled
```

### Alias de importación (`tsconfig.json`)

- `@core/*` → `app/core/*`
- `@shared/*` → `app/shared/*`
- `@features/*` → `app/features/*`
- `@environments/*` → `environments/*`

Usá siempre estos alias en lugar de rutas relativas profundas.

## Convenciones de código

### Angular

- Componentes **standalone**; no crear NgModules salvo que el proyecto ya lo exija en ese contexto.
- Páginas de feature con sufijo `.page.ts` (ej. `user-form.page.ts`, clase `UserFormPage`).
- Servicios de feature con sufijo `.service.ts`, `providedIn: 'root'`, `inject()` en lugar de constructor injection.
- Rutas lazy con `loadComponent` / `loadChildren`; rutas de feature exportadas como constantes (`PRODUCTS_ROUTES`, `USERS_ROUTES`).
- `ChangeDetectionStrategy.OnPush` en componentes nuevos.
- Plantillas **inline** en páginas de feature (seguir el patrón existente).
- Formularios reactivos (`ReactiveFormsModule`); validadores compartidos en `@shared/validators/`.

### Estilos

- Usar utilidades **Tailwind** en plantillas; no agregar CSS global salvo tokens en `src/styles.css`.
- Respetar la paleta `brand-*` y `slate-*` definida en `@theme`.
- Mantener el layout responsive existente (`max-w-*`, `px-6`, `rounded-xl`, etc.).

### TypeScript

- Tipos de dominio y DTOs en `@core/models/api.models.ts`.
- Prohibido `any` (regla ESLint `@typescript-eslint/no-explicit-any`).
- Comillas simples, ancho de línea 100 (Prettier).

### HTTP y entornos

- Base URL: `environment.apiBaseUrl` (por defecto `http://localhost:8080/api`).
- Interceptores registrados en `app.config.ts`: `mockApiInterceptor` → `authInterceptor` → `errorInterceptor`.
- En desarrollo, `mockEnabled: true` en `environment.development.ts` simula la API sin backend.
- Para probar contra la API real: backend en `../galileo`, `mockEnabled: false`, reiniciar `npm start`.

### Tests

- Archivos `*.spec.ts` junto al código bajo test.
- Servicios HTTP: `provideHttpClient()` + `provideHttpClientTesting()`, `http.verify()` en `afterEach`.
- Datos de prueba tipados; no duplicar interfaces fuera de `@core/models`.

## Qué evitar

- No commitear secretos, tokens reales ni archivos `.env` con credenciales.
- No modificar `node_modules/`, `dist/` ni `.angular/`.
- No introducir librerías de UI (Material, Bootstrap, etc.) sin pedido explícito; el proyecto usa Tailwind.
- No crear archivos `.scss` por componente si el resto de la feature usa plantillas inline con Tailwind.
- No romper el modo mock: cambios en endpoints deben reflejarse en `mock-api.interceptor.ts` y en `api-rest.md` si aplica.
- No hacer commits ni push salvo que el usuario lo pida explícitamente.

## Scaffolding

Generar artefactos con Angular CLI:

```bash
ng generate component features/<feature>/<name>.page --inline-template --change-detection=OnPush
ng generate service features/<feature>/<name>
```

Adaptá nombres y rutas al patrón existente en `features/products` o `features/users`.

## Archivos clave

| Archivo | Propósito |
| --- | --- |
| `src/app/app.config.ts` | Providers globales e interceptores HTTP |
| `src/app/app.routes.ts` | Rutas raíz, guard de auth, lazy loading |
| `src/app/core/http/mock-api.interceptor.ts` | Mock de la API en desarrollo |
| `src/app/core/models/api.models.ts` | Tipos compartidos con el backend |
| `src/environments/environment.development.ts` | `mockEnabled`, `apiBaseUrl` |
| `src/styles.css` | Tailwind, `@theme`, estilos base |

## Mantenimiento

Actualizá este archivo cuando cambien comandos, convenciones o flujos de verificación. Si un agente repite el mismo error, agregá una regla concreta aquí en lugar de ampliar el README.
