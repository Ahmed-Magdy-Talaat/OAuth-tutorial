import { useAuth } from '../context/AuthContext';
import { GoogleIcon } from '../components/GoogleIcon';
import { Navigate, Link } from 'react-router-dom';

/**
 * Login page with Google OAuth button
 * 
 * OAuth Flow:
 * 1. User clicks "Continue with Google"
 * 2. Frontend redirects to backend /auth/google
 * 3. Backend redirects to Google OAuth consent screen
 * 4. User grants permission
 * 5. Google redirects to backend callback with auth code
 * 6. Backend exchanges code for tokens, creates JWT
 * 7. Backend redirects to frontend with JWT in URL
 * 8. Frontend stores JWT and fetches user profile
 */
export function Login() {
  const { isAuthenticated, isLoading, error, login, clearError } = useAuth();

  // Redirect if already logged in
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  if (isLoading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="auth-layout">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-title">Welcome back</h1>
          <p className="auth-subtitle">Sign in to your account to continue</p>
        </div>

        {error && (
          <div className="error-message" onClick={clearError}>
            {error}
          </div>
        )}

        <button className="btn btn-google" onClick={login}>
          <GoogleIcon />
          Continue with Google
        </button>

        <div className="auth-footer">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </div>
      </div>
    </div>
  );
}
