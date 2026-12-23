import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchDashboard, logoutUser } from '../services/api';

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [tokenExpiresAt, setTokenExpiresAt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadDashboard = async () => {
      try {
        const response = await fetchDashboard();
        if (!isMounted) return;

        setUser(response.data.user);
        setTokenExpiresAt(response.data.session?.tokenExpiresAt || null);
      } catch (err) {
        if (!isMounted) return;
        const message =
          err.response?.data?.message ||
          'Failed to load dashboard information.';
        setError(message);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadDashboard();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch {
      // Clear local session even if the server request fails
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      navigate('/login', { replace: true });
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return (
      <main className="page-container">
        <div className="card dashboard-card">
          <p className="loading-text">Loading dashboard...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="page-container">
      <div className="card dashboard-card">
        <div className="dashboard-header">
          <div>
            <h1 className="card-title">Dashboard</h1>
            <p className="card-subtitle">
              {user ? `Welcome back, ${user.name}` : 'Account overview'}
            </p>
          </div>
          <button
            type="button"
            className="btn btn-outline"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>

        {error && (
          <div className="alert alert-error" role="alert">
            {error}
          </div>
        )}

        {user && (
          <div className="info-list">
            <div className="info-row">
              <span className="info-label">Name</span>
              <span className="info-value">{user.name}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Email</span>
              <span className="info-value">{user.email}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Role</span>
              <span className="info-value role-badge">{user.role}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Account Created</span>
              <span className="info-value">{formatDate(user.createdAt)}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Session Expires</span>
              <span className="info-value">{formatDate(tokenExpiresAt)}</span>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default Dashboard;
