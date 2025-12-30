// User type returned from the backend after OAuth authentication
export interface User {
  id: string;
  email: string;
  name: string;
  picture?: string;
  provider: 'google';
  createdAt: string;
}

// Auth context state
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// Auth context actions
export interface AuthContextType extends AuthState {
  login: () => void;
  logout: () => void;
  clearError: () => void;
}
