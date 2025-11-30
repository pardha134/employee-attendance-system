import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import './Navbar.css';

function Navbar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isEmployee = user?.role === 'employee';

  return (
    <nav className="navbar">
      <div className="nav-brand">Attendance System</div>
      <div className="nav-links">
        {isEmployee ? (
          <>
            <Link to="/employee/dashboard">Dashboard</Link>
            <Link to="/employee/attendance">Mark Attendance</Link>
            <Link to="/employee/history">History</Link>
            <Link to="/employee/summary">Summary</Link>
            <Link to="/employee/profile">Profile</Link>
          </>
        ) : (
          <>
            <Link to="/manager/dashboard">Dashboard</Link>
            <Link to="/manager/employees">Employees</Link>
            <Link to="/manager/reports">Reports</Link>
          </>
        )}
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;
