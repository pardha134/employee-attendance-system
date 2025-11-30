import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import connectDB from '../config/db.js';

dotenv.config();

const users = [
  {
    name: 'Manager User',
    email: 'manager@company.com',
    password: 'manager123',
    role: 'manager',
    employeeId: 'MGR001',
    department: 'Management'
  },
  {
    name: 'John Doe',
    email: 'john@company.com',
    password: 'employee123',
    role: 'employee',
    employeeId: 'EMP001',
    department: 'IT'
  },
  {
    name: 'Jane Smith',
    email: 'jane@company.com',
    password: 'employee123',
    role: 'employee',
    employeeId: 'EMP002',
    department: 'HR'
  },
  {
    name: 'Bob Johnson',
    email: 'bob@company.com',
    password: 'employee123',
    role: 'employee',
    employeeId: 'EMP003',
    department: 'IT'
  }
];

const seedUsers = async () => {
  try {
    await connectDB();
    await User.deleteMany();
    
    // Create users one by one to trigger password hashing
    for (const userData of users) {
      await User.create(userData);
    }
    
    console.log('Users seeded successfully');
    console.log('✓ Manager: manager@company.com / manager123');
    console.log('✓ Employee: john@company.com / employee123');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding users:', error);
    process.exit(1);
  }
};

seedUsers();
