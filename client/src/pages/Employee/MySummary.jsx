import { useState, useEffect } from 'react';
import { getMySummary } from '../../api/attendanceApi';
import Navbar from '../../components/Navbar/Navbar';
import './Employee.css';

function MySummary() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSummary();
  }, []);

  const fetchSummary = async () => {
    try {
      const response = await getMySummary();
      setSummary(response.data);
    } catch (error) {
      console.error('Error fetching summary:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="loading-spinner">
      <div className="spinner"></div>
    </div>
  );

  const attendanceRate = summary.total > 0 
    ? ((summary.present / summary.total) * 100).toFixed(1) 
    : 0;

  return (
    <div>
      <Navbar />
      <div className="summary-container">
        <h1>📊 Monthly Summary</h1>
        
        <div className="summary-grid">
          <div className="summary-card">
            <h3>📅 Total Days</h3>
            <p className="number">{summary.total}</p>
          </div>
          <div className="summary-card present">
            <h3>✓ Present</h3>
            <p className="number">{summary.present}</p>
          </div>
          <div className="summary-card absent">
            <h3>✗ Absent</h3>
            <p className="number">{summary.absent}</p>
          </div>
          <div className="summary-card late">
            <h3>⏰ Late</h3>
            <p className="number">{summary.late}</p>
          </div>
          <div className="summary-card half-day">
            <h3>⏱️ Half Day</h3>
            <p className="number">{summary.halfDay}</p>
          </div>
          <div className="summary-card">
            <h3>📈 Attendance Rate</h3>
            <p className="number">{attendanceRate}%</p>
          </div>
        </div>

        <div className="attendance-card" style={{ marginTop: '2rem' }}>
          <h2>Performance Insights</h2>
          <div style={{ fontSize: '1.1rem', lineHeight: '2' }}>
            <p>🎯 <strong>Working Days:</strong> {summary.total} days</p>
            <p>✅ <strong>Days Present:</strong> {summary.present} days ({((summary.present / summary.total) * 100).toFixed(1)}%)</p>
            <p>❌ <strong>Days Absent:</strong> {summary.absent} days ({((summary.absent / summary.total) * 100).toFixed(1)}%)</p>
            <p>⏰ <strong>Late Arrivals:</strong> {summary.late} times</p>
            <p>⏱️ <strong>Half Days:</strong> {summary.halfDay} days</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MySummary;
