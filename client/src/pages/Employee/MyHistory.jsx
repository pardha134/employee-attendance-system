import { useState, useEffect } from 'react';
import { getMyHistory } from '../../api/attendanceApi';
import Navbar from '../../components/Navbar/Navbar';
import './Employee.css';

function MyHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ startDate: '', endDate: '' });

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const response = await getMyHistory(filters.startDate, filters.endDate);
      setHistory(response.data);
    } catch (error) {
      console.error('Error fetching history:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = () => {
    fetchHistory();
  };

  const clearFilters = () => {
    setFilters({ startDate: '', endDate: '' });
    setTimeout(() => fetchHistory(), 100);
  };

  if (loading) return (
    <div className="loading-spinner">
      <div className="spinner"></div>
    </div>
  );

  return (
    <div>
      <Navbar />
      <div className="history-container">
        <h1>📋 My Attendance History</h1>
        
        <div className="filters">
          <input
            type="date"
            value={filters.startDate}
            onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
            placeholder="Start Date"
          />
          <input
            type="date"
            value={filters.endDate}
            onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
            placeholder="End Date"
          />
          <button onClick={handleFilter}>🔍 Filter</button>
          <button onClick={clearFilters} className="clear-btn">🔄 Clear</button>
        </div>

        {history.length === 0 ? (
          <div className="no-data">No attendance records found</div>
        ) : (
          <table className="attendance-table">
            <thead>
              <tr>
                <th>📅 Date</th>
                <th>🕐 Check-In</th>
                <th>🕐 Check-Out</th>
                <th>📊 Status</th>
                <th>⏱️ Hours</th>
              </tr>
            </thead>
            <tbody>
              {history.map((record) => (
                <tr key={record._id}>
                  <td>{new Date(record.date).toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}</td>
                  <td>{record.checkInTime || '-'}</td>
                  <td>{record.checkOutTime || '-'}</td>
                  <td><span className={`status ${record.status}`}>{record.status.toUpperCase()}</span></td>
                  <td><strong>{record.totalHours.toFixed(1)} hrs</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default MyHistory;
