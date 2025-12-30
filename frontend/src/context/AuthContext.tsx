import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { AuthContextType, AuthState, User } from '../types/auth';
import { initiateGoogleLogin, fetchCurrentUser, logoutUser } from '../services/api';

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TOKEN_KEY = 'oauth_token';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(initialState);

  // Check for existing token on mount
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem(TOKEN_KEY);
      
      if (token) {
        try {
          const user = await fetchCurrentUser(token);
          setState({
            user,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch {
          // Token invalid or expired
          localStorage.removeItem(TOKEN_KEY);
          setState({
            ...initialState,
            isLoading: false,
          });
        }
      } else {
        setState({
          ...initialState,
          isLoading: false,
        });
      }
    };

    initAuth();
  }, []);

  // Handle OAuth callback - check URL for token
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    const error = urlParams.get('error');

    if (token) {
      // Store token and fetch user
      localStorage.setItem(TOKEN_KEY, token);
      
      // Clean up URL
      window.history.replaceState({}, document.title, window.location.pathname);
      
      // Fetch user with new token
      fetchCurrentUser(token)
        .then((user: User) => {
          setState({
            user,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        })
        .catch(() => {
          localStorage.removeItem(TOKEN_KEY);
          setState({
            ...initialState,
            isLoading: false,
            error: 'Failed to authenticate',
          });
        });
    } else if (error) {
      // Clean up URL
      window.history.replaceState({}, document.title, window.location.pathname);
      
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: decodeURIComponent(error),
      }));
    }
  }, []);

  const login = () => {
    // Redirect to Google OAuth
    initiateGoogleLogin();
  };

  const logout = async () => {
    const token = localStorage.getItem(TOKEN_KEY);
    
    if (token) {
      try {
        await logoutUser(token);
      } catch {
        // Logout failed on server, but continue with local logout
      }
    }
    
    localStorage.removeItem(TOKEN_KEY);
    setState({
      ...initialState,
      isLoading: false,
    });
  };

  const clearError = () => {
    setState(prev => ({ ...prev, error: null }));
  };

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        logout,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
}
