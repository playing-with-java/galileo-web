import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { delay, of, throwError } from 'rxjs';
import { environment } from '@environments/environment';
import {
  LoginRequest,
  Page,
  Product,
  ProductRequest,
  QueryParams,
  User,
  UserRequest,
} from '../models/api.models';

let products: Product[] = [
  {
    id: 1,
    name: 'Monitor UltraWide',
    description: 'Monitor de 34 pulgadas para oficina.',
    price: 1250000,
  },
  {
    id: 2,
    name: 'Teclado mecanico',
    description: 'Teclado compacto de perfil bajo.',
    price: 280000,
  },
  {
    id: 3,
    name: 'Base para notebook',
    description: 'Soporte ergonomico de aluminio.',
    price: 95000,
  },
];
let users: User[] = [
  { id: 1, name: 'Ana Perez', email: 'ana.perez@example.com', rol: 'ADMIN' },
  { id: 2, name: 'Carlos Gomez', email: 'carlos.gomez@example.com', rol: 'USER' },
  { id: 3, name: 'Lucia Martinez', email: 'lucia.martinez@example.com', rol: 'USER' },
];

const response = <T>(body: T, status = 200) =>
  of(new HttpResponse<T>({ body, status })).pipe(delay(250));
const apiError = (status: number, title: string, detail: string) =>
  throwError(() => ({ status, error: { title, detail, status } })).pipe(delay(150));
const nextId = (items: { id: number }[]) => Math.max(0, ...items.map(({ id }) => id)) + 1;
const query = (params: URLSearchParams): QueryParams => ({
  page: Number(params.get('page') ?? 0),
  size: Number(params.get('size') ?? 10),
  search: params.get('search')?.trim().toLowerCase() ?? '',
});
const page = <T>(items: T[], parameters: QueryParams): Page<T> => {
  const start = parameters.page * parameters.size;
  return {
    content: items.slice(start, start + parameters.size),
    totalElements: items.length,
    totalPages: Math.max(1, Math.ceil(items.length / parameters.size)),
    size: parameters.size,
    number: parameters.page,
  };
};
const idFrom = (path: string): number | null => {
  const result = path.match(/\/(\d+)$/);
  return result ? Number(result[1]) : null;
};

export const mockApiInterceptor: HttpInterceptorFn = (request, next) => {
  if (!environment.mockEnabled) return next(request);
  const url = new URL(request.url, window.location.origin);
  const path = url.pathname;
  const id = idFrom(path);
  if (path.endsWith('/auth/login') && request.method === 'POST') {
    const payload = request.body as LoginRequest;
    return payload.email && payload.password
      ? response({ accessToken: 'mock-access-token' })
      : apiError(401, 'No autorizado', 'Las credenciales son obligatorias.');
  }
  if (path.endsWith('/products'))
    return productCollection(
      request.method,
      request.body as ProductRequest,
      query(url.searchParams),
    );
  if (path.includes('/products/') && id !== null)
    return productItem(request.method, id, request.body as ProductRequest);
  if (path.endsWith('/users'))
    return userCollection(request.method, request.body as UserRequest, query(url.searchParams));
  if (path.includes('/users/') && id !== null)
    return userItem(request.method, id, request.body as UserRequest);
  return next(request);
};

function productCollection(method: string, payload: ProductRequest, parameters: QueryParams) {
  if (method === 'GET')
    return response(
      page(
        products.filter((item) =>
          `${item.name} ${item.description}`.toLowerCase().includes(parameters.search),
        ),
        parameters,
      ),
    );
  if (method === 'POST') {
    const created = { id: nextId(products), ...payload };
    products = [...products, created];
    return response(created, 201);
  }
  return apiError(405, 'Metodo no permitido', 'La operacion solicitada no esta disponible.');
}
function productItem(method: string, id: number, payload: ProductRequest) {
  const index = products.findIndex((item) => item.id === id);
  if (index < 0) return apiError(404, 'No encontrado', 'El producto solicitado no existe.');
  if (method === 'GET') return response(products[index]);
  if (method === 'PUT') {
    const updated = { id, ...payload };
    products = products.map((item) => (item.id === id ? updated : item));
    return response(updated);
  }
  if (method === 'DELETE') {
    products = products.filter((item) => item.id !== id);
    return response(null, 204);
  }
  return apiError(405, 'Metodo no permitido', 'La operacion solicitada no esta disponible.');
}
function userCollection(method: string, payload: UserRequest, parameters: QueryParams) {
  if (method === 'GET')
    return response(
      page(
        users.filter((item) =>
          `${item.name} ${item.email}`.toLowerCase().includes(parameters.search),
        ),
        parameters,
      ),
    );
  if (method === 'POST') {
    const created: User = {
      id: nextId(users),
      name: payload.name,
      email: payload.email,
      rol: payload.rol ?? 'USER',
    };
    users = [...users, created];
    return response(created, 201);
  }
  return apiError(405, 'Metodo no permitido', 'La operacion solicitada no esta disponible.');
}
function userItem(method: string, id: number, payload: UserRequest) {
  const index = users.findIndex((item) => item.id === id);
  if (index < 0) return apiError(404, 'No encontrado', 'El usuario solicitado no existe.');
  if (method === 'GET') return response(users[index]);
  if (method === 'PUT') {
    const updated: User = {
      id,
      name: payload.name,
      email: payload.email,
      rol: payload.rol ?? users[index].rol,
    };
    users = users.map((item) => (item.id === id ? updated : item));
    return response(updated);
  }
  if (method === 'DELETE') {
    users = users.filter((item) => item.id !== id);
    return response(null, 204);
  }
  return apiError(405, 'Metodo no permitido', 'La operacion solicitada no esta disponible.');
}
