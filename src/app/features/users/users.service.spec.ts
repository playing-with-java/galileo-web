import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '@environments/environment';
import { User } from '@core/models/api.models';
import { UsersService } from './users.service';

describe('UsersService', () => {
  let service: UsersService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [UsersService, provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(UsersService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('creates a user with a typed request body', () => {
    const payload = {
      name: 'Marta Diaz',
      email: 'marta@example.com',
      password: 'secreta',
      rol: 'USER' as const,
    };
    let created: User | undefined;
    service.create(payload).subscribe((user) => (created = user));
    const request = http.expectOne(`${environment.apiBaseUrl}/users`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(payload);
    request.flush({ id: 4, name: payload.name, email: payload.email, rol: payload.rol });
    expect(created?.id).toBe(4);
  });
});
