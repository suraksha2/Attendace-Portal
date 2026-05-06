# Employee Attendance Portal

A fullstack employee attendance and leave management system with role-based access control.

**Repository:** https://github.com/suraksha2/Attendace-Portal

## Tech Stack

**Frontend:** React.js (Vite), React Router, Axios, Tailwind CSS  
**Backend:** Node.js, Express.js, Sequelize ORM, JWT, bcrypt  
**Database:** PostgreSQL

## Features

### Authentication
- JWT-based authentication
- Role-based access control (EMPLOYEE, MANAGER, HR)
- Auto-logout on token expiry (401 interceptor)

### Attendance
- Check-in / Check-out (one per day)
- Today's attendance status display
- Date range filtering
- View own / team / all attendance based on role

### Leave Management
- Apply for leave with leave types
- View leave history
- Approve / Reject with manager remarks
- Cannot approve own leave

### HR Panels
- **User Management:** Create, deactivate/activate, assign role, assign manager
- **Leave Configuration:** Create, edit, delete leave types

## Project Structure

```
employee-attendance-portal/
├── backend/
│   ├── src/
│   │   ├── config/         # Sequelize config
│   │   ├── controllers/    # API controllers
│   │   ├── middleware/     # Auth, RBAC, validation
│   │   ├── migrations/     # DB migrations
│   │   ├── models/         # Sequelize models
│   │   ├── routes/         # API routes
│   │   ├── seeders/        # DB seeders
│   │   ├── services/       # Business logic
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   ├── setup.js            # DB setup helper
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/     # ProtectedRoute, Navigation
│   │   ├── context/        # AuthContext
│   │   ├── pages/          # Login, CheckInOut, Timesheet, etc.
│   │   ├── routes/         # AppRoutes
│   │   └── services/       # Axios instance with interceptors
│   └── package.json
├── database.sql            # SQL schema + seed data
└── README.md
```

## Prerequisites

- Node.js v18+
- PostgreSQL v14+
- npm

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/suraksha2/Attendace-Portal.git
cd Attendace-Portal
```

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
```env
PORT=5000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_NAME=employee_attendance_dev

JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=1d

CLIENT_URL=http://localhost:5173
```

### 3. Database Setup

**Create the database:**
```bash
# Using psql
psql -U postgres -c "CREATE DATABASE employee_attendance_dev;"
```

Or create it manually via pgAdmin.

**Then load schema + seed data using ONE of these options:**

**Option A: Run setup script (recommended)**
```bash
cd backend
node setup.js
```

**Option B: Run SQL file directly**
```bash
psql -U postgres -d employee_attendance_dev -f ../database.sql
```

**Option C: Sequelize migrations**
```bash
cd backend
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
```

### 4. Frontend Setup

```bash
cd frontend
npm install
echo "VITE_API_URL=http://localhost:5000/api" > .env
```

## Running the App

**Backend:**
```bash
cd backend
npm start
# Backend → http://localhost:5000
```

**Frontend:**
```bash
cd frontend
npm run dev
# Frontend → http://localhost:5173
```

> **Note for macOS users:** Port 5000 may be used by AirPlay Receiver. Disable it in *System Settings → General → AirDrop & Handoff → AirPlay Receiver*, or change `PORT` in `.env` to `5001`.

## Default Login Credentials

All users have password: `password123`

| Role     | Email                 |
|----------|-----------------------|
| HR       | hr@example.com        |
| Manager  | manager@example.com   |
| Employee | alice@example.com     |
| Employee | bob@example.com       |

## Environment Variables

### Backend `.env`
| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default 5000) |
| `DB_HOST` | PostgreSQL host |
| `DB_PORT` | PostgreSQL port |
| `DB_USERNAME` | PostgreSQL username |
| `DB_PASSWORD` | PostgreSQL password |
| `DB_NAME` | Database name |
| `JWT_SECRET` | Secret for JWT signing |
| `JWT_EXPIRES_IN` | Token expiry (e.g., `1d`) |
| `CLIENT_URL` | Frontend URL for CORS |

### Frontend `.env`
| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Backend API base URL |

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST   | `/api/auth/login` | Login user |
| GET    | `/api/auth/me` | Get current user |

### Attendance
| Method | Endpoint | Access |
|--------|----------|--------|
| POST   | `/api/attendance/check-in` | All |
| POST   | `/api/attendance/check-out` | All |
| GET    | `/api/attendance/my-attendance` | All |
| GET    | `/api/attendance/team-attendance` | MANAGER |
| GET    | `/api/attendance/all-attendance` | HR |

### Leave
| Method | Endpoint | Access |
|--------|----------|--------|
| POST   | `/api/leaves/apply-leave` | All |
| GET    | `/api/leaves/my-leaves` | All |
| GET    | `/api/leaves/team-leaves` | MANAGER |
| PATCH  | `/api/leaves/:id/approve-reject` | MANAGER |

### Users (HR only)
| Method | Endpoint |
|--------|----------|
| GET    | `/api/users` |
| POST   | `/api/users` |
| PATCH  | `/api/users/:id/deactivate` |
| PATCH  | `/api/users/:id/activate` |
| PATCH  | `/api/users/assign-role` |
| PATCH  | `/api/users/assign-manager` |

### Leave Types (HR only)
| Method | Endpoint |
|--------|----------|
| GET    | `/api/leave-types` |
| POST   | `/api/leave-types` |
| PUT    | `/api/leave-types/:id` |
| DELETE | `/api/leave-types/:id` |

## Database Schema

### Users
`id`, `name`, `email`, `password`, `role`, `managerId`, `isActive`, `createdAt`, `updatedAt`

### Attendance
`id`, `userId`, `date`, `checkIn`, `checkOut` (unique constraint on `userId + date`)

### LeaveTypes
`id`, `name`, `annualQuota`

### LeaveRequests
`id`, `userId`, `leaveTypeId`, `startDate`, `endDate`, `reason`, `status`, `managerRemark`, `approvedBy`

## Pushing to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Employee Attendance Portal"
git branch -M main
git remote add origin https://github.com/suraksha2/Attendace-Portal.git
git push -u origin main
```

> Make sure `.env` files are NOT pushed (they're in `.gitignore`).

## License

MIT
