const express = require('express');
const {
  createUser,
  deactivateUser,
  assignRole,
  assignManager,
  getAllUsers,
} = require('../controllers/user.controller');
const { authenticate, allowRoles } = require('../middleware/authMiddleware');
const {
  validateCreateUser,
  validateAssignRole,
  validateAssignManager,
} = require('../middleware/validate.middleware');

const router = express.Router();

router.post('/', authenticate, allowRoles('HR'), validateCreateUser, createUser);
router.get('/', authenticate, allowRoles('HR'), getAllUsers);
router.patch('/:id/deactivate', authenticate, allowRoles('HR'), deactivateUser);
router.patch('/assign-role', authenticate, allowRoles('HR'), validateAssignRole, assignRole);
router.patch('/assign-manager', authenticate, allowRoles('HR'), validateAssignManager, assignManager);

module.exports = router;
