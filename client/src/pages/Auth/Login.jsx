import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../../api/authApi';
import { useAuthStore } from '../../store/authStore';
import './Auth.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const response = await login({ email, password });
      setAuth(response.data, response.data.token);
      navigate(response.data.role === 'manager' ? '/manager/dashboard' : '/employee/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login</h2>
        {error && <div className="error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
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
          <button type="submit">Login</button>
        </form>
        <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
          <p style={{ marginBottom: '0.5rem' }}>Don't have an account?</p>
          <p style={{ marginBottom: '1rem' }}>
            <Link to="/register" style={{ marginRight: '1rem' }}>Employee Registration</Link>
            |
            <Link to="/manager/register" style={{ marginLeft: '1rem' }}>Manager Registration</Link>
          </p>
          <p style={{ borderTop: '1px solid #ddd', paddingTop: '1rem', marginTop: '1rem' }}>
            <Link to="/manager/login" style={{ color: '#667eea', fontWeight: 'bold' }}>
              👨‍💼 Manager Login (Dedicated)
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
