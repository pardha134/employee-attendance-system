import { useAuthStore } from '../../store/authStore';
import Navbar from '../../components/Navbar/Navbar';
import './Employee.css';

function Profile() {
  const { user } = useAuthStore();

  return (
    <div>
      <Navbar />
      <div className="dashboard-container">
        <h1>👤 My Profile</h1>
        
        <div className="attendance-card">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem',
              fontSize: '3rem',
              color: 'white',
              fontWeight: 'bold'
            }}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <h2 style={{ margin: 0, color: '#2c3e50' }}>{user?.name}</h2>
            <p style={{ color: '#7f8c8d', marginTop: '0.5rem' }}>{user?.role?.toUpperCase()}</p>
          </div>

          <h2>📋 Personal Information</h2>
          <div style={{ marginTop: '1.5rem', fontSize: '1.1rem', lineHeight: '2.5' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: '#f8f9fa', borderRadius: '5px', marginBottom: '0.5rem' }}>
              <strong>📧 Email:</strong>
              <span>{user?.email}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: '#fff', borderRadius: '5px', marginBottom: '0.5rem' }}>
              <strong>🆔 Employee ID:</strong>
              <span style={{ fontWeight: 'bold', color: '#667eea' }}>{user?.employeeId}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: '#f8f9fa', borderRadius: '5px', marginBottom: '0.5rem' }}>
              <strong>🏢 Department:</strong>
              <span>{user?.department}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: '#fff', borderRadius: '5px', marginBottom: '0.5rem' }}>
              <strong>👤 Role:</strong>
              <span style={{ 
                padding: '0.25rem 0.75rem', 
                background: user?.role === 'manager' ? '#667eea' : '#27ae60',
                color: 'white',
                borderRadius: '20px',
                fontSize: '0.9rem'
              }}>
                {user?.role?.toUpperCase()}
              </span>
            </div>
          </div>
        </div>

        <div className="attendance-card" style={{ marginTop: '2rem' }}>
          <h2>🔐 Account Security</h2>
          <p style={{ color: '#7f8c8d', marginTop: '1rem' }}>
            Your account is secured with industry-standard encryption. 
            Contact your administrator to update your password or personal information.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Profile;
