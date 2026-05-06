const express = require('express');
const {
  createLeaveType,
  getAllLeaveTypes,
  updateLeaveType,
  deleteLeaveType,
} = require('../controllers/leaveType.controller');
const { authenticate, allowRoles } = require('../middleware/authMiddleware');
const { validateLeaveType } = require('../middleware/validate.middleware');

const router = express.Router();

router.post('/', authenticate, allowRoles('HR'), validateLeaveType, createLeaveType);
router.get('/', authenticate, allowRoles('HR'), getAllLeaveTypes);
router.put('/:id', authenticate, allowRoles('HR'), validateLeaveType, updateLeaveType);
router.delete('/:id', authenticate, allowRoles('HR'), deleteLeaveType);

module.exports = router;
