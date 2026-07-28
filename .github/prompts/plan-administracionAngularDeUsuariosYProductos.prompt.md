## Plan: Administración Angular de Usuarios y Productos

Se creará una aplicación Angular 22 standalone desde cero para administrar usuarios y productos. La UI usará páginas lazy-loaded, formularios reactivos, componentes compartidos y signals para el estado local. Los servicios consumirán contratos tipados; un interceptor elegirá entre mocks en memoria o la API real usando `environment.mockEnabled`, sin que las features conozcan el origen de datos.

### Contrato confirmado
- API real: `http://localhost:8080` con prefijo `/api`.
- Productos y usuarios: `GET /api/{resource}`, `GET /api/{resource}/{id}`, `POST /api/{resource}`, `PUT /api/{resource}/{id}`, `DELETE /api/{resource}/{id}`.
- Listados: `GET` con `page`, `size` y `search`. Se modelará una respuesta paginada estándar con contenido, total de elementos, total de páginas, tamaño y página actual; el adaptador de API será el único punto a modificar si el backend entrega otra forma.
- Autenticación: `POST /api/auth/login`, request `{ email, password }`, response `{ accessToken }`; las rutas protegidas reciben `Authorization: Bearer <accessToken>`.
- Errores: RFC 9457 (`application/problem+json`), convertido por el interceptor a un modelo de error de aplicación mostrable por la interfaz.

**Steps**
1. **Inicialización y calidad:** crear el proyecto Angular 22 con standalone APIs, routing, strict TypeScript y SCSS; configurar scripts npm para desarrollo, compilación, lint, formateo, pruebas con Vitest y cobertura. Añadir ESLint, Prettier, `.editorconfig`, configuración de aliases (`@core`, `@shared`, `@features`, `@environments`) y las variables `apiBaseUrl` y `mockEnabled` en `environment.ts` y `environment.development.ts`.
2. **Core y contratos:** crear `core/models` para `Product`, `User`, `Role`, `Page<T>`, `ApiProblemDetails`, `ApiError` y DTOs de request/response. Implementar `ApiConfig`, `AuthService` y `TokenStorageService`; agregar `authInterceptor` para el Bearer token, `errorInterceptor` para RFC 9457, `mockApiInterceptor` para el desvío de solicitudes y un guard funcional para rutas protegidas. *Depende de 1.*
3. **Infraestructura de mocks:** definir un registro extensible de handlers por método/ruta en `core/mocks`, con repositorios en memoria de usuarios y productos. Los handlers simularán paginación, búsqueda, latencia, CRUD y errores HTTP; se activarán solo cuando `mockEnabled` sea `true`. Los servicios siempre usarán URLs reales y HttpClient. *Depende de 2.*
4. **Base de experiencia y layout:** crear la shell autenticada con navegación responsive, área de contenido y vista de login. Crear elementos reutilizables: indicador de carga, estado vacío, alerta de error, modal de confirmación, notificaciones y controles de tabla/paginación/búsqueda; usar `ChangeDetectionStrategy.OnPush`, inputs/outputs tipados y signals donde corresponda. *Depende de 1; puede desarrollarse en paralelo con 2 y 3.*
5. **Feature de productos:** construir `ProductsService` con operaciones CRUD tipadas y parámetros de consulta; crear páginas lazy-loaded de listado, detalle y formulario de creación/edición. Implementar búsqueda paginada, confirmación de eliminación, navegación tras mutaciones, manejo de carga/error/vacío y validadores de nombre requerido, descripción requerida y precio positivo. *Depende de 2, 3 y 4.*
6. **Feature de usuarios:** construir `UsersService` y páginas lazy-loaded equivalentes, reutilizando el patrón de productos. Implementar validaciones para nombre requerido, email válido, contraseña requerida en alta y reglas de contraseña consistentes; el formulario de edición no requerirá contraseña salvo que el contrato indique lo contrario. El rol se presentará como `ADMIN` o `USER`, aunque el DTO de alta actual no lo incluya. *Depende de 2, 3 y 4.*
7. **Rutas y flujo de seguridad:** declarar rutas lazy para login, productos y usuarios, proteger el área administrativa con el guard y configurar redirecciones. El login almacenará el JWT y el cierre de sesión lo eliminará, retornando a la ruta pública. *Depende de 2, 4, 5 y 6.*
8. **Pruebas y verificación:** cubrir con Vitest los servicios, interceptores/mock handlers, guard, validadores, utilidades y componentes/páginas críticas. Ejecutar formateo, lint, pruebas con cobertura y build de producción; verificar manualmente el CRUD de ambos recursos tanto con mocks como contra la API real.

**Relevant files**
- `/home/fpedrozo/Documentos/projects/demo/galileo-web/api-rest.md` — referencia de contratos, que deberá ampliarse con `DELETE`, login, paginación, búsqueda y RFC 9457 para que la documentación refleje las decisiones acordadas.
- `/home/fpedrozo/Documentos/projects/demo/galileo-web/src/app/app.config.ts` — proveedores de router, HttpClient, interceptores y configuración global.
- `/home/fpedrozo/Documentos/projects/demo/galileo-web/src/app/app.routes.ts` — rutas públicas, protegidas y lazy-loaded.
- `/home/fpedrozo/Documentos/projects/demo/galileo-web/src/app/core/` — autenticación, interceptores, guard, configuración, modelos transversales y mocks.
- `/home/fpedrozo/Documentos/projects/demo/galileo-web/src/app/shared/` — shell y componentes reutilizables de estados, tablas, formularios, modales y notificaciones.
- `/home/fpedrozo/Documentos/projects/demo/galileo-web/src/app/features/products/` — DTOs, servicio, validadores, páginas y componentes de productos.
- `/home/fpedrozo/Documentos/projects/demo/galileo-web/src/app/features/users/` — DTOs, servicio, validadores, páginas y componentes de usuarios.
- `/home/fpedrozo/Documentos/projects/demo/galileo-web/src/environments/` — URL base y selector `mockEnabled` por entorno.
- `/home/fpedrozo/Documentos/projects/demo/galileo-web/package.json`, `angular.json`, `tsconfig.json`, `eslint.config.js`, `.prettierrc` — toolchain, calidad, aliases y scripts.

**Verification**
1. Ejecutar `npm run lint` y comprobar cero advertencias o errores.
2. Ejecutar `npm run format:check` y comprobar conformidad con Prettier.
3. Ejecutar `npm test -- --run` y revisar cobertura de servicios, validadores, interceptores, guard y componentes críticos.
4. Ejecutar `npm run build` en configuración de producción.
5. Con `mockEnabled: true`, realizar login y verificar altas, detalle, edición, búsqueda, paginación y eliminación de usuarios y productos, incluidos estados de carga, vacíos, validación y errores.
6. Con `mockEnabled: false`, ejecutar el mismo flujo contra `http://localhost:8080`, verificando el Bearer token, parámetros `page`, `size`, `search` y conversión de errores RFC 9457.

**Decisions**
- Se inicializa un proyecto nuevo porque el workspace no contiene código ni configuración Angular.
- El borrado será físico mediante `DELETE /api/{resource}/{id}` y estará disponible tras una confirmación explícita.
- La paginación utiliza `page`, `size` y `search`. La forma concreta de la respuesta se aislará en el adaptador para reducir el impacto de variaciones del backend.
- Se incluye autenticación JWT con `POST /api/auth/login`; no se incluyen registro, recuperación de contraseña, gestión de permisos por rol ni administración de roles.
- Se usará RFC 9457 para errores, con una capa de normalización para que la interfaz no dependa de detalles de HttpClient.
- Los mocks se ejecutan en un interceptor, no dentro de los servicios de feature, para conservar un solo contrato de consumo y facilitar nuevas entidades.
