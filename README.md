# Galileo Web

Frontend en [Angular](https://angular.dev/) 22 con [Tailwind CSS](https://tailwindcss.com/) 4 para administrar productos y usuarios de la API REST de Galileo.

Incluye autenticación JWT, listados paginados, formularios de alta/edición y un interceptor mock para desarrollo local sin backend. Los estilos se aplican con utilidades de Tailwind en plantillas y componentes.

## Requisitos

- **Node.js** `v22.22.3+`, `v24.15.0+` o `v26.0.0+` (requerido por Angular CLI 22)
- **npm** 10+

> Si usás [nvm](https://github.com/nvm-sh/nvm): `nvm use 22` antes de instalar o ejecutar el proyecto.

## Instalación

```bash
npm install
```

## Servidor de desarrollo

```bash
npm start
```

Equivalente a `ng serve`. La aplicación queda disponible en `http://localhost:4200/` y recarga automáticamente al modificar archivos fuente.

## Modo mock (por defecto)

En desarrollo, la app usa datos simulados en memoria. No hace falta levantar el backend.

Configuración en `src/environments/environment.development.ts`:

```typescript
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:8080/api',
  mockEnabled: true,
};
```

Para iniciar sesión en modo mock, ingresá cualquier email y contraseña no vacíos.

## Conectar con la API real

1. Levantá el backend [Galileo](../galileo) en otra terminal:

   ```bash
   cd ../galileo
   ./mvnw spring-boot:run
   ```

   La API queda en `http://localhost:8080/api`. Swagger UI: `http://localhost:8080/swagger-ui/index.html`.

2. En `src/environments/environment.development.ts`, cambiá `mockEnabled` a `false`.

3. Reiniciá el servidor de desarrollo con `npm start`.

La documentación de los endpoints está en [api-rest.md](./api-rest.md).

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm start` | Servidor de desarrollo |
| `npm run build` | Build de producción en `dist/` |
| `npm run watch` | Build en modo desarrollo con recarga |
| `npm test` | Tests unitarios con [Vitest](https://vitest.dev/) |
| `npm run test:coverage` | Tests con reporte de cobertura |
| `npm run lint` | Análisis estático con ESLint |
| `npm run format` | Formateo con Prettier |
| `npm run format:check` | Verificación de formato |

## Estilos (Tailwind CSS)

El proyecto usa **Tailwind CSS v4** integrado con PostCSS:

- Configuración global en `src/styles.css` (`@import 'tailwindcss'`, tema y tokens de marca).
- Plugin PostCSS en `.postcssrc.json` (`@tailwindcss/postcss`).

No hace falta configuración adicional para usar clases de Tailwind en los componentes Angular.

## Estructura del proyecto

```
src/
├── app/
│   ├── core/          # Auth, HTTP interceptors, modelos
│   ├── features/      # Login, productos y usuarios
│   └── shared/        # Layout y validadores reutilizables
└── environments/      # Configuración por entorno
```

## Scaffolding

Para generar componentes u otros artefactos con Angular CLI:

```bash
ng generate component component-name
ng generate --help
```

## Recursos

- [Angular CLI](https://angular.dev/tools/cli)
- [Documentación de Angular](https://angular.dev/)
- [Documentación de Tailwind CSS](https://tailwindcss.com/docs)
