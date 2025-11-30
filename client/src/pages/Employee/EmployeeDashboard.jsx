import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getEmployeeDashboard } from '../../api/dashboardApi';
import { useAuthStore } from '../../store/authStore';
import Navbar from '../../components/Navbar/Navbar';
import './Employee.css';

function EmployeeDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await getEmployeeDashboard();
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="loading-spinner">
      <div className="spinner"></div>
    </div>
  );

  const attendanceRate = stats?.monthlyPresent && (stats.monthlyPresent + stats.monthlyAbsent) > 0
    ? ((stats.monthlyPresent / (stats.monthlyPresent + stats.monthlyAbsent)) * 100).toFixed(1)
    : 0;

  return (
    <div>
      <Navbar />
      <div className="dashboard-container">
        <h1>👋 Welcome, {user?.name}!</h1>
        
        <div className="stats-grid">
          <div className="stat-card">
            <h3>📅 Today's Status</h3>
            <p className={`status ${stats?.todayStatus}`}>
              {stats?.todayStatus?.toUpperCase() || 'NOT MARKED'}
            </p>
          </div>
          
          <div className="stat-card">
            <h3>🕐 Check-In Status</h3>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: stats?.checkedIn ? '#27ae60' : '#e74c3c' }}>
              {stats?.checkedIn ? '✓ Checked In' : '✗ Not Checked In'}
            </p>
          </div>
          
          <div className="stat-card present">
            <h3>✓ Monthly Present</h3>
            <p className="number">{stats?.monthlyPresent || 0}</p>
          </div>
          
          <div className="stat-card absent">
            <h3>✗ Monthly Absent</h3>
            <p className="number">{stats?.monthlyAbsent || 0}</p>
          </div>

          <div className="stat-card late">
            <h3>⏰ Late Arrivals</h3>
            <p className="number">{stats?.monthlyLate || 0}</p>
          </div>

          <div className="stat-card">
            <h3>📊 Attendance Rate</h3>
            <p className="number">{attendanceRate}%</p>
          </div>
        </div>

        <div className="quick-actions">
          <button onClick={() => navigate('/employee/attendance')}>🕐 Mark Attendance</button>
          <button onClick={() => navigate('/employee/history')}>📋 View History</button>
          <button onClick={() => navigate('/employee/summary')}>📊 Monthly Summary</button>
          <button onClick={() => navigate('/employee/profile')}>👤 My Profile</button>
        </div>
      </div>
    </div>
  );
}

export default EmployeeDashboard;
