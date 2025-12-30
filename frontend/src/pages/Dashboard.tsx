import { useAuth } from '../context/AuthContext';

/**
 * Dashboard - Protected page shown after successful authentication
 * 
 * Displays user information retrieved from the OAuth provider
 */
export function Dashboard() {
  const { user, logout } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="user-info">
          {user.picture ? (
            <img src={user.picture} alt={user.name} className="user-avatar" />
          ) : (
            <div className="user-avatar" />
          )}
          <div>
            <div className="user-name">{user.name}</div>
            <div className="user-email">{user.email}</div>
          </div>
        </div>
        <button className="btn-logout" onClick={logout}>
          Sign out
        </button>
      </header>

      <main>
        <h2>Welcome to the Dashboard</h2>
        <p>You are successfully authenticated with Google OAuth 2.0</p>
        
        <div style={{ marginTop: '2rem', padding: '1rem', background: '#f5f5f5', borderRadius: '8px' }}>
          <h3 style={{ marginBottom: '1rem' }}>User Data from OAuth:</h3>
          <pre style={{ fontSize: '0.875rem', overflow: 'auto' }}>
            {JSON.stringify(user, null, 2)}
          </pre>
        </div>
      </main>
    </div>
  );
}
