import { useAuth } from '../context/AuthContext';
import { GoogleIcon } from '../components/GoogleIcon';
import { Navigate, Link } from 'react-router-dom';

/**
 * Signup page with Google OAuth
 * 
 * Note: With pure OAuth authentication, signup and login 
 * use the same OAuth flow. The backend determines whether
 * to create a new user or return an existing one.
 */
export function Signup() {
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
          <h1 className="auth-title">Create account</h1>
          <p className="auth-subtitle">Sign up to get started</p>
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
          Already have an account? <Link to="/login">Sign in</Link>
        </div>
      </div>
    </div>
  );
}
