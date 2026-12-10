import { Injectable, inject } from '@angular/core';
import { AuthConfig, OAuthService } from 'angular-oauth2-oidc';

/** Cấu hình đăng nhập Keycloak (realm "shop", client công khai "shop-web", Authorization Code + PKCE). */
export const authConfig: AuthConfig = {
  issuer: 'http://localhost:8180/realms/shop',
  clientId: 'shop-web',
  redirectUri: window.location.origin + '/',
  responseType: 'code',
  scope: 'openid profile email',
  postLogoutRedirectUri: window.location.origin + '/',
  requireHttps: false, // chỉ cho dev (localhost)
};

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly oauth = inject(OAuthService);

  /** Gọi một lần khi app khởi động: nạp cấu hình Keycloak và xử lý code trả về sau khi đăng nhập. */
  async init(): Promise<void> {
    this.oauth.configure(authConfig);
    await this.oauth.loadDiscoveryDocumentAndTryLogin();
    this.oauth.setupAutomaticSilentRefresh();
  }

  get loggedIn(): boolean {
    return this.oauth.hasValidAccessToken();
  }

  get username(): string {
    return (this.oauth.getIdentityClaims() as { preferred_username?: string } | null)?.preferred_username ?? '';
  }

  /** Role lấy từ claim realm_access.roles trong access token (cùng nguồn backend dùng). */
  get roles(): string[] {
    const token = this.oauth.getAccessToken();
    if (!token) return [];
    try {
      const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
      return payload.realm_access?.roles ?? [];
    } catch {
      return [];
    }
  }

  hasRole(role: string): boolean {
    return this.roles.includes(role);
  }

  get accessToken(): string {
    return this.oauth.getAccessToken();
  }

  login(): void {
    this.oauth.initCodeFlow();
  }

  logout(): void {
    this.oauth.logOut();
  }
}