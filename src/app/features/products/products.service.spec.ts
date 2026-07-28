import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '@environments/environment';
import { Page, Product } from '@core/models/api.models';
import { ProductsService } from './products.service';

describe('ProductsService', () => {
  let service: ProductsService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ProductsService, provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ProductsService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('queries a paginated products list', () => {
    let result: Page<Product> | undefined;
    service.list({ page: 0, size: 10, search: 'monitor' }).subscribe((page) => (result = page));
    const request = http.expectOne(
      (candidate) =>
        candidate.url === `${environment.apiBaseUrl}/products` &&
        candidate.params.get('search') === 'monitor',
    );
    expect(request.request.method).toBe('GET');
    request.flush({ content: [], totalElements: 0, totalPages: 1, size: 10, number: 0 });
    expect(result?.totalElements).toBe(0);
  });
});
