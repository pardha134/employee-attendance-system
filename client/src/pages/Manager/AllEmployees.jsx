import { useState, useEffect } from 'react';
import { getAllAttendance } from '../../api/attendanceApi';
import Navbar from '../../components/Navbar/Navbar';
import './Manager.css';

function AllEmployees() {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    status: ''
  });

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    setLoading(true);
    try {
      const response = await getAllAttendance(filters);
      setAttendance(response.data);
    } catch (error) {
      console.error('Error fetching attendance:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = () => {
    fetchAttendance();
  };

  const clearFilters = () => {
    setFilters({ startDate: '', endDate: '', status: '' });
    setTimeout(() => fetchAttendance(), 100);
  };

  if (loading) return (
    <div className="loading-spinner">
      <div className="spinner"></div>
    </div>
  );

  return (
    <div>
      <Navbar />
      <div className="employees-container">
        <h1>👥 All Employees Attendance</h1>
        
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
          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          >
            <option value="">All Status</option>
            <option value="present">Present</option>
            <option value="absent">Absent</option>
            <option value="late">Late</option>
            <option value="half-day">Half Day</option>
          </select>
          <button onClick={handleFilter}>🔍 Filter</button>
          <button onClick={clearFilters} className="clear-btn">🔄 Clear</button>
        </div>

        {attendance.length === 0 ? (
          <div className="no-data">No attendance records found</div>
        ) : (
          <table className="attendance-table">
            <thead>
              <tr>
                <th>👤 Employee ID</th>
                <th>📝 Name</th>
                <th>🏢 Department</th>
                <th>📅 Date</th>
                <th>🕐 Check-In</th>
                <th>🕐 Check-Out</th>
                <th>📊 Status</th>
                <th>⏱️ Hours</th>
              </tr>
            </thead>
            <tbody>
              {attendance.map((record) => (
                <tr key={record._id}>
                  <td><strong>{record.userId?.employeeId}</strong></td>
                  <td>{record.userId?.name}</td>
                  <td>{record.userId?.department}</td>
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

export default AllEmployees;
