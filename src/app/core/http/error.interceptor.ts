import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { ApiProblemDetails } from '../models/api.models';

export const errorInterceptor: HttpInterceptorFn = (request, next) =>
  next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      const problem = error.error as ApiProblemDetails | null;
      const message = problem?.title ?? error.statusText ?? 'No se pudo completar la solicitud.';
      return throwError(
        () => new Error(problem?.detail ? `${message}: ${problem.detail}` : message),
      );
    }),
  );
