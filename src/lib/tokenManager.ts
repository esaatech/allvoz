import { User } from 'firebase/auth';

interface DjangoUser {
  id: string;
  email: string;
  first_name?: string;
  last_name?: string;
  is_active: boolean;
  date_joined: string;
}

interface TokenResponse {
  access: string;
  refresh: string;
}

class TokenManager {
  private static instance: TokenManager;
  private accessToken: string | null = null;
  private refreshToken: string | null = null;
  private djangoUser: DjangoUser | null = null;

  private constructor() {
    // Load tokens from localStorage on initialization
    this.loadTokensFromStorage();
  }

  static getInstance(): TokenManager {
    if (!TokenManager.instance) {
      TokenManager.instance = new TokenManager();
    }
    return TokenManager.instance;
  }

  private loadTokensFromStorage(): void {
    this.accessToken = localStorage.getItem('access_token');
    this.refreshToken = localStorage.getItem('refresh_token');
    
    const userData = localStorage.getItem('django_user');
    if (userData) {
      this.djangoUser = JSON.parse(userData);
    }
  }

  private saveTokensToStorage(): void {
    if (this.accessToken) {
      localStorage.setItem('access_token', this.accessToken);
    }
    if (this.refreshToken) {
      localStorage.setItem('refresh_token', this.refreshToken);
    }
    if (this.djangoUser) {
      localStorage.setItem('django_user', JSON.stringify(this.djangoUser));
    }
  }

  private clearTokensFromStorage(): void {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('django_user');
  }

  async syncUserWithDjango(firebaseUser: User): Promise<void> {
    try {
      // Get Firebase ID token
      const idToken = await firebaseUser.getIdToken();
      
      // Send to Django backend to create/update user and get tokens
      const response = await fetch(`${import.meta.env.VITE_DJANGO_API_URL || ''}/api/auth/firebase/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id_token: idToken,
          email: firebaseUser.email,
          display_name: firebaseUser.displayName,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to sync with Django backend');
      }

      const data: TokenResponse & { user: DjangoUser } = await response.json();
      
      // Store tokens and user data
      this.accessToken = data.access;
      this.refreshToken = data.refresh;
      this.djangoUser = data.user;
      
      this.saveTokensToStorage();
    } catch (error) {
      console.error('Error syncing user with Django:', error);
      throw error;
    }
  }

  async refreshAccessToken(): Promise<string> {
    if (!this.refreshToken) {
      throw new Error('No refresh token available');
    }

    try {
      const response = await fetch(`${import.meta.env.VITE_DJANGO_API_URL || ''}/api/auth/token/refresh/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          refresh: this.refreshToken,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to refresh token');
      }

      const data: { access: string } = await response.json();
      this.accessToken = data.access;
      this.saveTokensToStorage();
      
      return this.accessToken;
    } catch (error) {
      console.error('Error refreshing token:', error);
      this.logout();
      throw error;
    }
  }

  async makeAuthenticatedRequest(url: string, options: RequestInit = {}): Promise<Response> {
    let token = this.accessToken;

    // If no token, try to refresh
    if (!token && this.refreshToken) {
      token = await this.refreshAccessToken();
    }

    if (!token) {
      throw new Error('No valid token available');
    }

    const headers = {
      ...options.headers,
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    };

    const response = await fetch(url, {
      ...options,
      headers,
    });

    // If token expired, try to refresh and retry
    if (response.status === 401 && this.refreshToken) {
      try {
        token = await this.refreshAccessToken();
        const retryHeaders = {
          ...options.headers,
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        };
        
        return fetch(url, {
          ...options,
          headers: retryHeaders,
        });
      } catch (refreshError) {
        this.logout();
        throw refreshError;
      }
    }

    return response;
  }

  logout(): void {
    this.accessToken = null;
    this.refreshToken = null;
    this.djangoUser = null;
    this.clearTokensFromStorage();
  }

  getAccessToken(): string | null {
    return this.accessToken;
  }

  getDjangoUser(): DjangoUser | null {
    return this.djangoUser;
  }

  isAuthenticated(): boolean {
    return !!this.accessToken;
  }
}

export const tokenManager = TokenManager.getInstance();
export type { DjangoUser, TokenResponse };
