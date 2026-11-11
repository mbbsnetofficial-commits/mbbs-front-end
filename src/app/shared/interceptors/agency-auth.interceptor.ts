import { inject } from '@angular/core';
import {
  HttpClient,
  HttpErrorResponse,
  HttpInterceptorFn
} from '@angular/common/http';
import { Router } from '@angular/router';
import {
  Observable,
  catchError,
  finalize,
  shareReplay,
  switchMap,
  tap,
  throwError
} from 'rxjs';
import { AgencyTokenService } from '../../agencies/services/agency-token.service';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/b2b-api.models';

let agencyRefreshInFlight$: Observable<any> | null = null;

const B2B_PATH_PATTERNS = [
  '/api/v1/auth/agency',
  '/api/v1/agencies',
  '/api/v1/agency/',
  '/api/v1/collaborations',
  '/api/v1/applications',
  '/api/v1/offers',
  '/api/v1/partnerships'
];

export function isAgencyApiRequest(url: string): boolean {
  if (!url) return false;
  return B2B_PATH_PATTERNS.some((pattern) => url.includes(pattern));
}

const PUBLIC_AGENCY_AUTH_ENDPOINTS = [
  '/auth/agency/login',
  '/auth/agency/set-password',
  '/auth/agency/forgot-password',
  '/auth/agency/reset-password',
  '/auth/agency/refresh-token',
  '/agencies/register'
];

export function isPublicAgencyEndpoint(url: string): boolean {
  return PUBLIC_AGENCY_AUTH_ENDPOINTS.some((ep) => url.includes(ep));
}

export const agencyAuthInterceptor: HttpInterceptorFn = (request, next) => {
  if (!isAgencyApiRequest(request.url)) {
    return next(request);
  }

  const tokenService = inject(AgencyTokenService);
  const http = inject(HttpClient);
  const router = inject(Router);

  const accessToken = tokenService.getAccessToken();
  const isPublic = isPublicAgencyEndpoint(request.url);

  // Set withCredentials: true so that HTTP-only refresh cookies are preserved
  let modifiedRequest = request.clone({
    withCredentials: true
  });

  if (accessToken && !isPublic) {
    modifiedRequest = modifiedRequest.clone({
      setHeaders: {
        Authorization: `Bearer ${accessToken}`
      }
    });
  }

  return next(modifiedRequest).pipe(
    catchError((error: HttpErrorResponse) => {
      // If error is not 401 Unauthorized or request is already calling public endpoint, pass through
      if (error.status !== 401 || isPublic) {
        return throwError(() => error);
      }

      const refreshToken = tokenService.getRefreshToken();
      const refreshUrl = `${environment.apiBaseUrl || '/api/v1'}/auth/agency/refresh-token`;

      if (!refreshInFlight$()) {
        const body = refreshToken ? { refreshToken } : {};
        agencyRefreshInFlight$ = http
          .post<ApiResponse<{ token: string; refreshToken: string }>>(
            refreshUrl,
            body,
            { withCredentials: true }
          )
          .pipe(
            tap((res) => {
              if (res?.data?.token) {
                tokenService.updateAccessToken(res.data.token, res.data.refreshToken);
              }
            }),
            finalize(() => {
              agencyRefreshInFlight$ = null;
            }),
            shareReplay({ bufferSize: 1, refCount: false })
          );
      }

      return agencyRefreshInFlight$!.pipe(
        switchMap((res) => {
          const newToken = res?.data?.token || tokenService.getAccessToken() || '';
          return next(
            request.clone({
              setHeaders: { Authorization: `Bearer ${newToken}` },
              withCredentials: true
            })
          );
        }),
        catchError((refreshError: unknown) => {
          tokenService.clearSession();
          void router.navigate(['/agencies/auth/login'], {
            queryParams: { session_expired: '1' }
          });
          return throwError(() => refreshError);
        })
      );
    })
  );
};

function refreshInFlight$(): Observable<any> | null {
  return agencyRefreshInFlight$;
}
