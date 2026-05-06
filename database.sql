-- Employee Attendance Portal Database Schema and Seed Data
-- PostgreSQL

-- Drop tables if they exist
DROP TABLE IF EXISTS LeaveRequests CASCADE;
DROP TABLE IF EXISTS LeaveTypes CASCADE;
DROP TABLE IF EXISTS Attendance CASCADE;
DROP TABLE IF EXISTS Users CASCADE;

-- Create Users table
CREATE TABLE Users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('EMPLOYEE', 'MANAGER', 'HR')),
    managerId INTEGER REFERENCES Users(id) ON DELETE SET NULL,
    isActive BOOLEAN DEFAULT TRUE,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Attendance table
CREATE TABLE Attendance (
    id SERIAL PRIMARY KEY,
    userId INTEGER NOT NULL REFERENCES Users(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    checkIn TIME,
    checkOut TIME,
    UNIQUE(userId, date),
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create LeaveTypes table
CREATE TABLE LeaveTypes (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    annualQuota INTEGER NOT NULL DEFAULT 0,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create LeaveRequests table
CREATE TABLE LeaveRequests (
    id SERIAL PRIMARY KEY,
    userId INTEGER NOT NULL REFERENCES Users(id) ON DELETE CASCADE,
    leaveTypeId INTEGER NOT NULL REFERENCES LeaveTypes(id) ON DELETE CASCADE,
    startDate DATE NOT NULL,
    endDate DATE NOT NULL,
    reason TEXT,
    status VARCHAR(50) NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED')),
    managerRemark TEXT,
    approvedBy INTEGER REFERENCES Users(id) ON DELETE SET NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_attendance_userId ON Attendance(userId);
CREATE INDEX idx_attendance_date ON Attendance(date);
CREATE INDEX idx_leaverequests_userId ON LeaveRequests(userId);
CREATE INDEX idx_leaverequests_status ON LeaveRequests(status);
CREATE INDEX idx_leaverequests_dates ON LeaveRequests(startDate, endDate);
CREATE INDEX idx_users_role ON Users(role);
CREATE INDEX idx_users_managerId ON Users(managerId);

-- Seed Data
-- Passwords are hashed with bcrypt (cost: 10)
-- password123 = $2b$10$N9qo8uLOickgx2ZMRZoMy.MrqK5qKqKqKqKqKqKqKqKqKqKqKqKq

-- Insert HR user
INSERT INTO Users (name, email, password, role, isActive) VALUES
('HR Admin', 'hr@example.com', '$2b$10$N9qo8uLOickgx2ZMRZoMy.MrqK5qKqKqKqKqKqKqKqKqKqKqKqKq', 'HR', TRUE);

-- Insert Manager user
INSERT INTO Users (name, email, password, role, isActive) VALUES
('Manager', 'manager@example.com', '$2b$10$N9qo8uLOickgx2ZMRZoMy.MrqK5qKqKqKqKqKqKqKqKqKqKqKqKq', 'MANAGER', TRUE);

-- Insert Employees (assigned to Manager)
INSERT INTO Users (name, email, password, role, managerId, isActive) VALUES
('Alice Johnson', 'alice@example.com', '$2b$10$N9qo8uLOickgx2ZMRZoMy.MrqK5qKqKqKqKqKqKqKqKqKqKqKqKq', 'EMPLOYEE', 2, TRUE),
('Bob Smith', 'bob@example.com', '$2b$10$N9qo8uLOickgx2ZMRZoMy.MrqK5qKqKqKqKqKqKqKqKqKqKqKqKq', 'EMPLOYEE', 2, TRUE);

-- Insert Leave Types
INSERT INTO LeaveTypes (name, annualQuota) VALUES
('Sick Leave', 12),
('Casual Leave', 10),
('Annual Leave', 20),
('Maternity Leave', 90),
('Paternity Leave', 15);

-- Sample Attendance Records (for testing)
INSERT INTO Attendance (userId, date, checkIn, checkOut) VALUES
(3, CURRENT_DATE - INTERVAL '1 day', '09:00:00', '18:00:00'),
(3, CURRENT_DATE - INTERVAL '2 days', '09:15:00', '17:45:00'),
(4, CURRENT_DATE - INTERVAL '1 day', '09:30:00', '18:30:00');

-- Sample Leave Requests (for testing)
INSERT INTO LeaveRequests (userId, leaveTypeId, startDate, endDate, reason, status, managerRemark, approvedBy) VALUES
(3, 2, CURRENT_DATE + INTERVAL '7 days', CURRENT_DATE + INTERVAL '8 days', 'Personal work', 'APPROVED', 'Approved', 2),
(4, 3, CURRENT_DATE + INTERVAL '14 days', CURRENT_DATE + INTERVAL '16 days', 'Family vacation', 'PENDING', NULL, NULL);
