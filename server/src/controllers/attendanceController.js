import Attendance from '../models/Attendance.js';
import User from '../models/User.js';

const getTodayDate = () => new Date().toISOString().split('T')[0];

const getFormattedTime = () => {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
};

const calculateHours = (checkIn, checkOut) => {
  try {
    // Remove AM/PM if present and parse time
    const cleanCheckIn = checkIn.replace(/\s*(AM|PM)/i, '').trim();
    const cleanCheckOut = checkOut.replace(/\s*(AM|PM)/i, '').trim();
    
    const [inHour, inMin] = cleanCheckIn.split(':').map(Number);
    const [outHour, outMin] = cleanCheckOut.split(':').map(Number);
    
    if (isNaN(inHour) || isNaN(inMin) || isNaN(outHour) || isNaN(outMin)) {
      return 0;
    }
    
    let totalMinutes = (outHour * 60 + outMin) - (inHour * 60 + inMin);
    
    // Handle case where checkout is next day
    if (totalMinutes < 0) {
      totalMinutes += 24 * 60;
    }
    
    return parseFloat((totalMinutes / 60).toFixed(2));
  } catch (error) {
    console.error('Error calculating hours:', error);
    return 0;
  }
};

export const checkIn = async (req, res) => {
  try {
    const today = getTodayDate();
    const checkInTime = getFormattedTime();

    let attendance = await Attendance.findOne({ userId: req.user._id, date: today });

    if (attendance && attendance.checkInTime) {
      return res.status(400).json({ success: false, message: 'Already checked in today' });
    }

    const hour = new Date().getHours();
    const status = hour > 9 ? 'late' : 'present';

    if (attendance) {
      attendance.checkInTime = checkInTime;
      attendance.status = status;
      await attendance.save();
    } else {
      attendance = await Attendance.create({
        userId: req.user._id,
        date: today,
        checkInTime,
        status
      });
    }

    res.json({ success: true, data: attendance });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const checkOut = async (req, res) => {
  try {
    const today = getTodayDate();
    const checkOutTime = getFormattedTime();

    const attendance = await Attendance.findOne({ userId: req.user._id, date: today });

    if (!attendance || !attendance.checkInTime) {
      return res.status(400).json({ success: false, message: 'Must check in first' });
    }

    if (attendance.checkOutTime) {
      return res.status(400).json({ success: false, message: 'Already checked out today' });
    }

    attendance.checkOutTime = checkOutTime;
    const hours = calculateHours(attendance.checkInTime, checkOutTime);
    attendance.totalHours = hours;
    
    if (hours < 4) {
      attendance.status = 'half-day';
    }

    await attendance.save();

    res.json({ success: true, data: attendance });
  } catch (error) {
    console.error('Checkout error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getMyHistory = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const query = { userId: req.user._id };

    if (startDate && endDate) {
      query.date = { $gte: startDate, $lte: endDate };
    }

    const attendance = await Attendance.find(query).sort({ date: -1 });
    res.json({ success: true, data: attendance });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getMySummary = async (req, res) => {
  try {
    const attendance = await Attendance.find({ userId: req.user._id });

    const summary = {
      total: attendance.length,
      present: attendance.filter(a => a.status === 'present').length,
      absent: attendance.filter(a => a.status === 'absent').length,
      late: attendance.filter(a => a.status === 'late').length,
      halfDay: attendance.filter(a => a.status === 'half-day').length
    };

    res.json({ success: true, data: summary });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getTodayStatus = async (req, res) => {
  try {
    const today = getTodayDate();
    const attendance = await Attendance.findOne({ userId: req.user._id, date: today });

    res.json({ success: true, data: attendance || null });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllAttendance = async (req, res) => {
  try {
    const { employeeId, startDate, endDate, status } = req.query;
    const query = {};

    if (employeeId) {
      const user = await User.findOne({ employeeId });
      if (user) query.userId = user._id;
    }

    if (startDate && endDate) {
      query.date = { $gte: startDate, $lte: endDate };
    }

    if (status) {
      query.status = status;
    }

    const attendance = await Attendance.find(query).populate('userId', 'name email employeeId department').sort({ date: -1 });
    res.json({ success: true, data: attendance });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getEmployeeAttendance = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'Employee not found' });
    }

    const attendance = await Attendance.find({ userId: req.params.id }).sort({ date: -1 });
    res.json({ success: true, data: attendance });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAttendanceSummary = async (req, res) => {
  try {
    const today = getTodayDate();
    const allUsers = await User.find({ role: 'employee' });
    const todayAttendance = await Attendance.find({ date: today });

    const summary = {
      totalEmployees: allUsers.length,
      present: todayAttendance.filter(a => a.status === 'present' || a.status === 'late').length,
      absent: allUsers.length - todayAttendance.length,
      late: todayAttendance.filter(a => a.status === 'late').length,
      halfDay: todayAttendance.filter(a => a.status === 'half-day').length
    };

    res.json({ success: true, data: summary });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const exportAttendance = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const query = {};

    if (startDate && endDate) {
      query.date = { $gte: startDate, $lte: endDate };
    }

    const attendance = await Attendance.find(query).populate('userId', 'name email employeeId department');

    const csvData = attendance.map(a => ({
      EmployeeID: a.userId.employeeId,
      Name: a.userId.name,
      Department: a.userId.department,
      Date: a.date,
      CheckIn: a.checkInTime || 'N/A',
      CheckOut: a.checkOutTime || 'N/A',
      Status: a.status,
      TotalHours: a.totalHours
    }));

    res.json({ success: true, data: csvData });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getTodayStatusAll = async (req, res) => {
  try {
    const today = getTodayDate();
    const allEmployees = await User.find({ role: 'employee' });
    const todayAttendance = await Attendance.find({ date: today }).populate('userId', 'name email employeeId department');

    const presentEmployees = todayAttendance.filter(a => a.checkInTime);
    const absentEmployees = allEmployees.filter(emp => 
      !todayAttendance.some(att => att.userId._id.toString() === emp._id.toString())
    );

    res.json({
      success: true,
      data: {
        present: presentEmployees,
        absent: absentEmployees.map(emp => ({
          _id: emp._id,
          name: emp.name,
          email: emp.email,
          employeeId: emp.employeeId,
          department: emp.department
        }))
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
