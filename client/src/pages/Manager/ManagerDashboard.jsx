import { useState, useEffect } from 'react';
import { getManagerDashboard } from '../../api/dashboardApi';
import { useAuthStore } from '../../store/authStore';
import Navbar from '../../components/Navbar/Navbar';
import './Manager.css';

function ManagerDashboard() {
  const [stats, setStats] = useState(null);
  const { user } = useAuthStore();

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await getManagerDashboard();
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    }
  };

  if (!stats) return <div>Loading...</div>;

  return (
    <div>
      <Navbar />
      <div className="dashboard-container">
        <h1>Manager Dashboard - Welcome, {user?.name}</h1>
        
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Employees</h3>
            <p className="number">{stats.totalEmployees}</p>
          </div>
          <div className="stat-card present">
            <h3>Present Today</h3>
            <p className="number">{stats.presentToday}</p>
          </div>
          <div className="stat-card absent">
            <h3>Absent Today</h3>
            <p className="number">{stats.absentToday}</p>
          </div>
          <div className="stat-card late">
            <h3>Late Today</h3>
            <p className="number">{stats.lateToday}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ManagerDashboard;
