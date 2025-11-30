# 🎯 Employee Attendance Management System

A modern, full-stack MERN application designed for streamlined attendance tracking with role-based access control for Employees and Managers. Features a beautiful gradient UI, real-time updates, and comprehensive reporting capabilities.

![MERN Stack](https://img.shields.io/badge/Stack-MERN-green)
![License](https://img.shields.io/badge/License-MIT-blue)
![Status](https://img.shields.io/badge/Status-Production%20Ready-success)

## ✨ Key Features

### 👨‍💼 Employee Features
- ✅ **Secure Authentication** - Register & Login with JWT
- 🕐 **Daily Check-In/Out** - Mark attendance with real-time clock
- 📊 **Personal Dashboard** - View today's status and monthly stats
- 📋 **Attendance History** - Filter and view past attendance records
- 📈 **Monthly Summary** - Detailed breakdown with attendance rate
- 👤 **Profile Management** - View personal information
- 🎨 **Beautiful UI** - Modern gradient design with smooth animations

### 👨‍⚖️ Manager Features
- 📊 **Manager Dashboard** - Real-time team attendance overview
- 👥 **Employee Management** - View all employee attendance records
- 🔍 **Advanced Filtering** - Filter by date range, status, employee
- 📥 **CSV Export** - Download attendance reports for analysis
- 📈 **Analytics** - Attendance rates and performance insights
- 🎯 **Quick Actions** - Pre-set date ranges for reports
- 📱 **Responsive Design** - Works on all devices

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library
- **Vite** - Lightning-fast build tool
- **Zustand** - Lightweight state management
- **Axios** - HTTP client
- **React Router** - Client-side routing
- **CSS3** - Custom gradient styling with animations

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Secure authentication
- **bcryptjs** - Password hashing

## 📁 Project Structure

```
employee-attendance-system/
├── server/                      # Backend
│   ├── src/
│   │   ├── config/             # Database & environment config
│   │   ├── models/             # Mongoose schemas
│   │   ├── controllers/        # Business logic
│   │   ├── routes/             # API routes
│   │   ├── middleware/         # Auth & role middleware
│   │   ├── utils/              # Helper functions
│   │   ├── seed/               # Database seeders
│   │   ├── app.js              # Express app
│   │   └── server.js           # Entry point
│   └── package.json
│
└── client/                      # Frontend
    ├── src/
    │   ├── api/                # API calls
    │   ├── components/         # Reusable components
    │   ├── pages/              # Page components
    │   │   ├── Auth/           # Login & Register
    │   │   ├── Employee/       # Employee pages
    │   │   └── Manager/        # Manager pages
    │   ├── store/              # Zustand store
    │   ├── App.jsx             # Main app component
    │   └── main.jsx            # Entry point
    └── package.json
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd employee-attendance-system
```

2. **Backend Setup**
```bash
cd server
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
```

3. **Seed Database**
```bash
npm run seed
```

4. **Start Backend**
```bash
npm run dev
# Server runs on http://localhost:5000
```

5. **Frontend Setup** (in new terminal)
```bash
cd client
npm install
npm run dev
# Client runs on http://localhost:3000
```

## 🔐 Test Credentials

After seeding the database, use these credentials:

### Manager Account
- **Email:** manager@company.com
- **Password:** manager123

### Employee Accounts
- **Email:** john@company.com | **Password:** employee123
- **Email:** jane@company.com | **Password:** employee123
- **Email:** bob@company.com | **Password:** employee123

## 📊 Database Schema

### Users Collection
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: "employee" | "manager",
  employeeId: String (unique),
  department: String,
  createdAt: Date
}
```

### Attendance Collection
```javascript
{
  userId: ObjectId (ref: User),
  date: String (YYYY-MM-DD),
  checkInTime: String,
  checkOutTime: String,
  status: "present" | "absent" | "late" | "half-day",
  totalHours: Number,
  createdAt: Date
}
```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new employee
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Employee Attendance
- `POST /api/attendance/checkin` - Check in
- `POST /api/attendance/checkout` - Check out
- `GET /api/attendance/my-history` - Get personal history
- `GET /api/attendance/my-summary` - Get monthly summary
- `GET /api/attendance/today` - Get today's status

### Manager Attendance
- `GET /api/attendance/all` - Get all attendance (with filters)
- `GET /api/attendance/employee/:id` - Get employee attendance
- `GET /api/attendance/summary` - Get team summary
- `GET /api/attendance/export` - Export CSV report

### Dashboard
- `GET /api/dashboard/employee` - Employee dashboard stats
- `GET /api/dashboard/manager` - Manager dashboard stats

## 🎨 Features Showcase

### Beautiful UI/UX
- 🌈 Modern gradient backgrounds
- ✨ Smooth animations and transitions
- 📱 Fully responsive design
- 🎯 Intuitive navigation
- ⚡ Fast loading with optimized assets

### Security
- 🔒 JWT-based authentication
- 🛡️ Password hashing with bcrypt
- 🚫 Role-based access control
- ✅ Protected API routes

### Performance
- ⚡ Vite for fast development
- 🚀 Optimized production builds
- 📦 Code splitting
- 🔄 Efficient state management

## 📝 Environment Variables

### Server (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/attendance_system
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Built with ❤️ using the MERN Stack

---

### 🌟 Perfect for:
- Small to medium businesses
- Educational institutions
- Remote teams
- Freelance projects
- Portfolio demonstrations
- Learning MERN stack development

**Star ⭐ this repository if you find it helpful!**
