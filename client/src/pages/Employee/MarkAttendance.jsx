import { useState, useEffect } from 'react';
import { checkIn, checkOut, getTodayStatus } from '../../api/attendanceApi';
import Navbar from '../../components/Navbar/Navbar';
import './Employee.css';

function MarkAttendance() {
  const [todayStatus, setTodayStatus] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    fetchTodayStatus();
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const fetchTodayStatus = async () => {
    try {
      const response = await getTodayStatus();
      setTodayStatus(response.data);
    } catch (error) {
      console.error('Error fetching status:', error);
    }
  };

  const handleCheckIn = async () => {
    setLoading(true);
    setMessage('');
    setError('');
    try {
      await checkIn();
      setMessage('✓ Checked in successfully!');
      fetchTodayStatus();
    } catch (err) {
      setError(err.response?.data?.message || 'Check-in failed');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckOut = async () => {
    setLoading(true);
    setMessage('');
    setError('');
    try {
      await checkOut();
      setMessage('✓ Checked out successfully!');
      fetchTodayStatus();
    } catch (err) {
      setError(err.response?.data?.message || 'Check-out failed');
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit',
      hour12: true 
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div>
      <Navbar />
      <div className="attendance-container">
        <h1>Mark Attendance</h1>
        
        {message && <div className="message">{message}</div>}
        {error && <div className="error-message">{error}</div>}
        
        <div className="attendance-card">
          <h2>{formatDate(currentTime)}</h2>
          <div className="current-time">{formatTime(currentTime)}</div>
          
          <h2>Today's Status</h2>
          {todayStatus ? (
            <div style={{ fontSize: '1.1rem', lineHeight: '2' }}>
              <p><strong>Status:</strong> <span className={`status ${todayStatus.status}`}>{todayStatus.status.toUpperCase()}</span></p>
              <p><strong>Check-In:</strong> {todayStatus.checkInTime || 'Not checked in'}</p>
              <p><strong>Check-Out:</strong> {todayStatus.checkOutTime || 'Not checked out'}</p>
              {todayStatus.totalHours > 0 && (
                <p><strong>Total Hours:</strong> {todayStatus.totalHours.toFixed(2)} hrs</p>
              )}
            </div>
          ) : (
            <p style={{ color: '#7f8c8d', fontSize: '1.1rem' }}>No attendance marked today</p>
          )}
        </div>

        <div className="action-buttons">
          <button 
            onClick={handleCheckIn} 
            disabled={todayStatus?.checkInTime || loading}
            className="btn-primary"
          >
            {loading ? 'Processing...' : '🕐 Check In'}
          </button>
          <button 
            onClick={handleCheckOut} 
            disabled={!todayStatus?.checkInTime || todayStatus?.checkOutTime || loading}
            className="btn-secondary"
          >
            {loading ? 'Processing...' : '🕐 Check Out'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MarkAttendance;
