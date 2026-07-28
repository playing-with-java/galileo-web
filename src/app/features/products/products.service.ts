import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '@environments/environment';
import { Page, Product, ProductRequest, QueryParams } from '@core/models/api.models';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiBaseUrl}/products`;
  list(query: QueryParams): Observable<Page<Product>> {
    return this.http.get<Page<Product>>(this.url, {
      params: new HttpParams()
        .set('page', query.page)
        .set('size', query.size)
        .set('search', query.search),
    });
  }
  get(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.url}/${id}`);
  }
  create(payload: ProductRequest): Observable<Product> {
    return this.http.post<Product>(this.url, payload);
  }
  update(id: number, payload: ProductRequest): Observable<Product> {
    return this.http.put<Product>(`${this.url}/${id}`, payload);
  }
  remove(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
