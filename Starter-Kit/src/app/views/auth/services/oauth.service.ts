import { Injectable } from '@angular/core';
import { AppSettings, oauthConfig, TokenResponse } from './oauth.interface';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class OauthService {
  
  // Configuración OAuth
  private config: oauthConfig = {
    authorizePath: 'http://localhost:60652/oauth2/authorize',  // ← URL de autorización
    clientId: '89cfc4c0-b0c5-47ab-a8f0-2f813dbbe000',        // ← Tu audience
    redirectUri: 'http://localhost:4200/auth/callback',       // ← Callback Angular
    scope: 'openid'
  };

  // Configuración de tu API
  private appSettings: AppSettings = {
    audience: '89cfc4c0-b0c5-47ab-a8f0-2f813dbbe000',
    oauthUrl: 'http://localhost:60652', 
    oauthPath: 'http://localhost:60652/oauth2', 
    oauthApi: 'http://localhost:60652/v0'
  };

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  // ============================================
  // 1. GENERAR STATE (Seguridad anti-CSRF)
  // ============================================
  private generateState(): string {
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
  }

  // ============================================
  // 2. INICIAR FLUJO OAUTH (Redirigir a login)
  // ============================================
  iniciarOAuth(mensaje?: string): void {
    // Generar y guardar state
    const state = this.generateState();
    sessionStorage.setItem('oauth_state', state);
    
    // Guardar mensaje opcional (ej: "Sesión expirada")
    if (mensaje) {
      sessionStorage.setItem('oauth_mensaje', mensaje);
    }

    // Construir URL de autorización
    const params = new URLSearchParams({
      client_id: this.config.clientId,
      redirect_uri: this.config.redirectUri,
      response_type: 'code',
      response_mode: 'query',
      state: state,
      scope: this.config.scope
    });

    const authUrl = `${this.config.authorizePath}?${params.toString()}`;
    
    console.log('🔐 Redirigiendo a OAuth:', authUrl);
    
    // Redirigir al usuario al servidor de autorización
    window.location.href = authUrl;
  }

  // ============================================
  // 3. PROCESAR CALLBACK (Cuando regresa el usuario)
  // ============================================
  procesarCallback(code: string, state: string): Observable<TokenResponse> {
    // PASO 1: Verificar state (seguridad anti-CSRF)
    const savedState = sessionStorage.getItem('oauth_state');

    if (!savedState) {
      return throwError(() => new Error('No se encontró state en sesión'));
    }

    if (state !== savedState) {
      sessionStorage.removeItem('oauth_state');
      return throwError(() => new Error('State inválido - Posible ataque CSRF'));
    }

    // PASO 2: Limpiar state usado
    sessionStorage.removeItem('oauth_state');

    // PASO 3: Intercambiar code por token
    console.log('🔄 Intercambiando código por token...');

    return this.intercambiarCodigoPorToken(code);
  }

  // ============================================
  // 4. INTERCAMBIAR CÓDIGO POR TOKEN
  // ============================================
  private intercambiarCodigoPorToken(code: string): Observable<TokenResponse> {
    // URL del endpoint de token
    const tokenUrl = `${this.appSettings.oauthPath}/token`;

    // Body del request (x-www-form-urlencoded)
    const body = new URLSearchParams({
      grant_type: 'authorization_code',
      code: code,
      redirect_uri: this.config.redirectUri,
      client_id: this.config.clientId
    });

    // Headers
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded'
    });

    // Hacer POST al servidor OAuth
    return this.http.post<TokenResponse>(tokenUrl, body.toString(), { headers })
      .pipe(
        tap(response => {
          console.log('✅ Token recibido:', response);
          
          // Guardar token y usuario en localStorage
          localStorage.setItem('access_token', response.access_token);
          localStorage.setItem('token_type', response.token_type);
          localStorage.setItem('usuario', JSON.stringify(response.usuario));
          
          // Calcular y guardar fecha de expiración
          const expiresAt = Date.now() + (response.expires_in * 1000);
          localStorage.setItem('expires_at', expiresAt.toString());
        }),
        catchError(error => {
          console.error('❌ Error intercambiando código:', error);
          return throwError(() => error);
        })
      );
  }

  // ============================================
  // 5. VERIFICAR SI ESTÁ AUTENTICADO
  // ============================================
  isAuthenticated(): boolean {
    const token = localStorage.getItem('access_token');
    const expiresAt = localStorage.getItem('expires_at');

    if (!token || !expiresAt) {
      return false;
    }

    // Verificar si el token ha expirado
    const isExpired = Date.now() > parseInt(expiresAt, 10);
    
    if (isExpired) {
      this.logout(); // Limpiar si expiró
      return false;
    }

    return true;
  }

  // ============================================
  // 6. OBTENER TOKEN ACTUAL
  // ============================================
  getToken(): string | null {
    if (this.isAuthenticated()) {
      return localStorage.getItem('access_token');
    }
    return null;
  }

  // ============================================
  // 7. OBTENER USUARIO ACTUAL
  // ============================================
  getUsuario(): any {
    const usuario = localStorage.getItem('usuario');
    return usuario ? JSON.parse(usuario) : null;
  }

  // ============================================
  // 8. CERRAR SESIÓN
  // ============================================
  logout(): void {
    localStorage.removeItem('access_token');
    localStorage.removeItem('token_type');
    localStorage.removeItem('usuario');
    localStorage.removeItem('expires_at');
    sessionStorage.clear();
    
    this.router.navigate(['/login']);
  }

  // ============================================
  // 9. REFRESCAR TOKEN (si tu API lo soporta)
  // ============================================
  refreshToken(): Observable<TokenResponse> {
    const refreshToken = localStorage.getItem('refresh_token');
    
    if (!refreshToken) {
      return throwError(() => new Error('No hay refresh token'));
    }

    const tokenUrl = `${this.appSettings.oauthPath}/token`;
    
    const body = new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: refreshToken,
      client_id: this.config.clientId
    });

    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded'
    });

    return this.http.post<TokenResponse>(tokenUrl, body.toString(), { headers })
      .pipe(
        tap(response => {
          localStorage.setItem('access_token', response.access_token);
          const expiresAt = Date.now() + (response.expires_in * 1000);
          localStorage.setItem('expires_at', expiresAt.toString());
        })
      );
  }
}