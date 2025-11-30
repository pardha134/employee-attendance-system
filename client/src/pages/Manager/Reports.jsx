import { useState } from 'react';
import { exportAttendance } from '../../api/attendanceApi';
import Navbar from '../../components/Navbar/Navbar';
import './Manager.css';

function Reports() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    if (!startDate || !endDate) {
      setError('Please select both start and end dates');
      return;
    }

    setLoading(true);
    setMessage('');
    setError('');

    try {
      const response = await exportAttendance(startDate, endDate);
      
      if (!response.data || response.data.length === 0) {
        setError('No data found for the selected date range');
        return;
      }

      const csv = convertToCSV(response.data);
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `attendance_report_${startDate}_to_${endDate}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
      
      setMessage(`✓ Report exported successfully! (${response.data.length} records)`);
    } catch (err) {
      setError('Error exporting report: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const convertToCSV = (data) => {
    if (!data || data.length === 0) return '';
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(row => Object.values(row).map(val => `"${val}"`).join(','));
    return [headers, ...rows].join('\n');
  };

  const setQuickRange = (days) => {
    const end = new Date();
    const start = new Date();
    start.setDate(start.getDate() - days);
    
    setEndDate(end.toISOString().split('T')[0]);
    setStartDate(start.toISOString().split('T')[0]);
  };

  return (
    <div>
      <Navbar />
      <div className="reports-container">
        <h1>📊 Export Attendance Reports</h1>
        
        {message && <div className="message">{message}</div>}
        {error && <div className="error-message">{error}</div>}
        
        <div className="export-form">
          <h2>Select Date Range</h2>
          
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
            <button onClick={() => setQuickRange(7)} style={{ flex: 1, minWidth: '120px' }}>Last 7 Days</button>
            <button onClick={() => setQuickRange(30)} style={{ flex: 1, minWidth: '120px' }}>Last 30 Days</button>
            <button onClick={() => setQuickRange(90)} style={{ flex: 1, minWidth: '120px' }}>Last 90 Days</button>
          </div>

          <label>Start Date:</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            max={new Date().toISOString().split('T')[0]}
          />
          
          <label>End Date:</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            max={new Date().toISOString().split('T')[0]}
          />
          
          <button onClick={handleExport} disabled={loading}>
            {loading ? '⏳ Exporting...' : '📥 Export CSV Report'}
          </button>
        </div>

        <div className="attendance-card" style={{ marginTop: '2rem' }}>
          <h2>📋 Report Information</h2>
          <p>Export attendance data in CSV format for analysis in Excel, Google Sheets, or other tools.</p>
          <ul style={{ marginTop: '1rem', lineHeight: '2' }}>
            <li>✓ Includes Employee ID, Name, Department</li>
            <li>✓ Check-in and Check-out times</li>
            <li>✓ Attendance status and total hours</li>
            <li>✓ Date range filtering</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Reports;
