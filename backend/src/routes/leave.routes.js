const express = require('express');
const {
  applyLeave,
  getMyLeaves,
  getTeamLeaves,
  approveRejectLeave,
} = require('../controllers/leave.controller');
const { authenticate, allowRoles } = require('../middleware/authMiddleware');
const { validateApplyLeave, validateApproveLeave } = require('../middleware/validate.middleware');

const router = express.Router();

router.post('/apply-leave', authenticate, allowRoles('EMPLOYEE', 'MANAGER', 'HR'), validateApplyLeave, applyLeave);
router.get('/my-leaves', authenticate, allowRoles('EMPLOYEE', 'MANAGER', 'HR'), getMyLeaves);
router.get('/team-leaves', authenticate, allowRoles('MANAGER'), getTeamLeaves);
router.patch('/:id/approve-reject', authenticate, allowRoles('MANAGER'), validateApproveLeave, approveRejectLeave);

module.exports = router;
