import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../../api/authApi';
import { useAuthStore } from '../../store/authStore';
import './Auth.css';

function ManagerLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const response = await login({ email, password });
      
      // Check if user is actually a manager
      if (response.data.role !== 'manager') {
        setError('This login is for managers only. Please use employee login.');
        setLoading(false);
        return;
      }
      
      setAuth(response.data, response.data.token);
      navigate('/manager/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>👨‍💼 Manager Login</h2>
        <p style={{ textAlign: 'center', color: '#7f8c8d', marginBottom: '1rem' }}>
          Login to access manager dashboard
        </p>
        {error && <div className="error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Manager Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login as Manager'}
          </button>
        </form>
        <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
          <p style={{ marginBottom: '0.5rem' }}>
            <Link to="/login">← Back to General Login</Link>
          </p>
          <p style={{ marginBottom: '0.5rem' }}>
            Don't have a manager account?
          </p>
          <p>
            <Link to="/manager/register">Register as Manager</Link>
          </p>
          <p style={{ marginTop: '1rem', color: '#7f8c8d' }}>
            Are you an employee? <Link to="/login">Employee Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ManagerLogin;
