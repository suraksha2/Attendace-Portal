const express = require('express');
const healthRoutes = require('./health.routes');
const authRoutes = require('./auth.routes');
const attendanceRoutes = require('./attendance.routes');
const leaveRoutes = require('./leave.routes');
const userRoutes = require('./user.routes');
const leaveTypeRoutes = require('./leaveType.routes');

const router = express.Router();

router.use('/health', healthRoutes);
router.use('/auth', authRoutes);
router.use('/attendance', attendanceRoutes);
router.use('/leaves', leaveRoutes);
router.use('/users', userRoutes);
router.use('/leave-types', leaveTypeRoutes);

module.exports = router;
