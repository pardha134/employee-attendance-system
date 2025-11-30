import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import ManagerLogin from './pages/Auth/ManagerLogin';
import ManagerRegister from './pages/Auth/ManagerRegister';
import EmployeeDashboard from './pages/Employee/EmployeeDashboard';
import MarkAttendance from './pages/Employee/MarkAttendance';
import MyHistory from './pages/Employee/MyHistory';
import MySummary from './pages/Employee/MySummary';
import Profile from './pages/Employee/Profile';
import ManagerDashboard from './pages/Manager/ManagerDashboard';
import AllEmployees from './pages/Manager/AllEmployees';
import Reports from './pages/Manager/Reports';

const PrivateRoute = ({ children, role }) => {
  const { user } = useAuthStore();
  
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  
  return children;
};

function App() {
  const { user } = useAuthStore();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/manager/login" element={<ManagerLogin />} />
        <Route path="/manager/register" element={<ManagerRegister />} />
        
        <Route path="/" element={
          user?.role === 'manager' ? <Navigate to="/manager/dashboard" /> : <Navigate to="/employee/dashboard" />
        } />

        <Route path="/employee/dashboard" element={<PrivateRoute role="employee"><EmployeeDashboard /></PrivateRoute>} />
        <Route path="/employee/attendance" element={<PrivateRoute role="employee"><MarkAttendance /></PrivateRoute>} />
        <Route path="/employee/history" element={<PrivateRoute role="employee"><MyHistory /></PrivateRoute>} />
        <Route path="/employee/summary" element={<PrivateRoute role="employee"><MySummary /></PrivateRoute>} />
        <Route path="/employee/profile" element={<PrivateRoute role="employee"><Profile /></PrivateRoute>} />

        <Route path="/manager/dashboard" element={<PrivateRoute role="manager"><ManagerDashboard /></PrivateRoute>} />
        <Route path="/manager/employees" element={<PrivateRoute role="manager"><AllEmployees /></PrivateRoute>} />
        <Route path="/manager/reports" element={<PrivateRoute role="manager"><Reports /></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
