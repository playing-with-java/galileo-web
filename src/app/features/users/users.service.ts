import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '@environments/environment';
import { Page, QueryParams, User, UserRequest } from '@core/models/api.models';

@Injectable({ providedIn: 'root' })
export class UsersService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiBaseUrl}/users`;
  list(query: QueryParams): Observable<Page<User>> {
    return this.http.get<Page<User>>(this.url, {
      params: new HttpParams()
        .set('page', query.page)
        .set('size', query.size)
        .set('search', query.search),
    });
  }
  get(id: number): Observable<User> {
    return this.http.get<User>(`${this.url}/${id}`);
  }
  create(payload: UserRequest): Observable<User> {
    return this.http.post<User>(this.url, payload);
  }
  update(id: number, payload: UserRequest): Observable<User> {
    return this.http.put<User>(`${this.url}/${id}`, payload);
  }
  remove(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
