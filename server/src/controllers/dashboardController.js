import Attendance from '../models/Attendance.js';
import User from '../models/User.js';

export const getEmployeeDashboard = async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const thisMonth = today.substring(0, 7);
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const sevenDaysAgoStr = sevenDaysAgo.toISOString().split('T')[0];

    const todayAttendance = await Attendance.findOne({ userId: req.user._id, date: today });
    const monthAttendance = await Attendance.find({
      userId: req.user._id,
      date: { $regex: `^${thisMonth}` }
    }).sort({ date: -1 });

    const recentAttendance = await Attendance.find({
      userId: req.user._id,
      date: { $gte: sevenDaysAgoStr, $lte: today }
    }).sort({ date: -1 }).limit(7);

    const stats = {
      todayStatus: todayAttendance?.status || 'absent',
      checkedIn: !!todayAttendance?.checkInTime,
      checkedOut: !!todayAttendance?.checkOutTime,
      checkInTime: todayAttendance?.checkInTime || null,
      checkOutTime: todayAttendance?.checkOutTime || null,
      monthlyPresent: monthAttendance.filter(a => a.status === 'present' || a.status === 'late').length,
      monthlyAbsent: monthAttendance.filter(a => a.status === 'absent').length,
      monthlyLate: monthAttendance.filter(a => a.status === 'late').length,
      monthlyHalfDay: monthAttendance.filter(a => a.status === 'half-day').length,
      totalHoursThisMonth: monthAttendance.reduce((sum, a) => sum + (a.totalHours || 0), 0).toFixed(1),
      recentAttendance: recentAttendance
    };

    res.json({ success: true, data: stats });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getManagerDashboard = async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const thisMonth = today.substring(0, 7);

    const allEmployees = await User.find({ role: 'employee' });
    const todayAttendance = await Attendance.find({ date: today }).populate('userId', 'name employeeId department');
    const monthAttendance = await Attendance.find({ date: { $regex: `^${thisMonth}` } });

    // Get absent employees today
    const absentEmployees = allEmployees.filter(emp => 
      !todayAttendance.some(att => att.userId._id.toString() === emp._id.toString())
    ).map(emp => ({
      name: emp.name,
      employeeId: emp.employeeId,
      department: emp.department
    }));

    // Weekly attendance trend (last 7 days)
    const weeklyTrend = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const dayAttendance = await Attendance.find({ date: dateStr });
      weeklyTrend.push({
        date: dateStr,
        present: dayAttendance.filter(a => a.status === 'present' || a.status === 'late').length,
        absent: allEmployees.length - dayAttendance.length
      });
    }

    // Department-wise attendance
    const departments = [...new Set(allEmployees.map(e => e.department))];
    const departmentStats = departments.map(dept => {
      const deptEmployees = allEmployees.filter(e => e.department === dept);
      const deptAttendance = todayAttendance.filter(a => a.userId.department === dept);
      return {
        department: dept,
        total: deptEmployees.length,
        present: deptAttendance.length,
        absent: deptEmployees.length - deptAttendance.length
      };
    });

    const stats = {
      totalEmployees: allEmployees.length,
      presentToday: todayAttendance.filter(a => a.checkInTime).length,
      absentToday: allEmployees.length - todayAttendance.length,
      lateToday: todayAttendance.filter(a => a.status === 'late').length,
      monthlyAvgAttendance: ((monthAttendance.length / (allEmployees.length * new Date().getDate())) * 100).toFixed(1),
      absentEmployees: absentEmployees,
      weeklyTrend: weeklyTrend,
      departmentStats: departmentStats
    };

    res.json({ success: true, data: stats });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
