export interface oauthConfig 
{
    authorizePath: string;
    clientId:string;
    redirectUri: string;
    scope: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;  // ← Cambiar a number, no string
  usuario: {
    ruc: string;
    dni: string;
    nombre: string;
    email: string;
  };
}

export interface AppSettings {
    audience:string;
    oauthUrl:string;
    oauthPath:string;
    oauthApi:string;
}

export interface LoginId
{
    _authorizeAttemptRepository: string;
    _dispositivoConocidoRepositorio: string;
    _sessionRepository:string;
    _userRepository:string;
}