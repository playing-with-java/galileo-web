export type Role = 'ADMIN' | 'USER';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
}
export interface ProductRequest {
  name: string;
  description: string;
  price: number;
}
export interface User {
  id: number;
  name: string;
  email: string;
  rol: Role;
}
export interface UserRequest {
  name: string;
  email: string;
  password?: string;
  rol?: Role;
}
export interface LoginRequest {
  email: string;
  password: string;
}
export interface LoginResponse {
  accessToken: string;
}
export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}
export interface QueryParams {
  page: number;
  size: number;
  search: string;
}
export interface ApiProblemDetails {
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  instance?: string;
}
export interface ApiError {
  status: number;
  message: string;
  detail?: string;
}
