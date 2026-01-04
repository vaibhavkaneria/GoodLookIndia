import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

/**
 * HTTP Interceptor - Automatically adds JWT token to all API requests
 * 
 * How it works:
 * 1. Intercepts every HTTP request before it's sent
 * 2. Gets the JWT token from AuthService
 * 3. Adds it to the Authorization header as "Bearer <token>"
 * 4. Lets the request continue
 * 
 * This way, we don't have to manually add the token to every API call!
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();

  // Clone the request and add the Authorization header if token exists
  if (token) {
    const clonedRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(clonedRequest);
  }

  // If no token, just pass the request through unchanged
  return next(req);
};

