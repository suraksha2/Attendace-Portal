const express = require('express');
const {
  checkIn,
  checkOut,
  getMyAttendance,
  getTeamAttendance,
  getAllAttendance,
} = require('../controllers/attendance.controller');
const { authenticate, allowRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/check-in', authenticate, allowRoles('EMPLOYEE', 'MANAGER', 'HR'), checkIn);
router.post('/check-out', authenticate, allowRoles('EMPLOYEE', 'MANAGER', 'HR'), checkOut);
router.get('/my-attendance', authenticate, allowRoles('EMPLOYEE', 'MANAGER', 'HR'), getMyAttendance);
router.get('/team-attendance', authenticate, allowRoles('MANAGER'), getTeamAttendance);
router.get('/all-attendance', authenticate, allowRoles('HR'), getAllAttendance);

module.exports = router;
