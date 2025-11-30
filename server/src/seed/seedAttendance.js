import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Attendance from '../models/Attendance.js';
import User from '../models/User.js';
import connectDB from '../config/db.js';

dotenv.config();

const generateAttendance = async () => {
  try {
    await connectDB();
    
    const employees = await User.find({ role: 'employee' });
    
    if (employees.length === 0) {
      console.log('No employees found. Run seedUsers.js first.');
      process.exit(1);
    }

    await Attendance.deleteMany();

    const attendanceData = [];
    const today = new Date();

    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];

      for (const employee of employees) {
        const random = Math.random();
        
        if (random > 0.1) {
          const status = random > 0.8 ? 'late' : 'present';
          const checkInTime = status === 'late' ? '09:30' : '09:00';
          const checkOutTime = '18:00';
          
          // Calculate hours properly
          const [inHour, inMin] = checkInTime.split(':').map(Number);
          const [outHour, outMin] = checkOutTime.split(':').map(Number);
          const totalHours = ((outHour * 60 + outMin) - (inHour * 60 + inMin)) / 60;
          
          attendanceData.push({
            userId: employee._id,
            date: dateStr,
            checkInTime,
            checkOutTime,
            status,
            totalHours
          });
        }
      }
    }

    await Attendance.insertMany(attendanceData);
    console.log('Attendance data seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding attendance:', error);
    process.exit(1);
  }
};

generateAttendance();
