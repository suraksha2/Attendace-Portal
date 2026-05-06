exports.validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ message: 'Invalid email format' });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters' });
  }

  next();
};

exports.validateCreateUser = (req, res, next) => {
  const { name, email, password, role, managerId } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({ message: 'Name, email, password, and role are required' });
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ message: 'Invalid email format' });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters' });
  }

  if (!['EMPLOYEE', 'MANAGER', 'HR'].includes(role)) {
    return res.status(400).json({ message: 'Invalid role. Must be EMPLOYEE, MANAGER, or HR' });
  }

  if (role === 'EMPLOYEE' && !managerId) {
    return res.status(400).json({ message: 'Manager ID is required for employees' });
  }

  next();
};

exports.validateApplyLeave = (req, res, next) => {
  const { leaveTypeId, startDate, endDate } = req.body;

  if (!leaveTypeId || !startDate || !endDate) {
    return res.status(400).json({ message: 'Leave type, start date, and end date are required' });
  }

  if (new Date(startDate) > new Date(endDate)) {
    return res.status(400).json({ message: 'End date must be after start date' });
  }

  next();
};

exports.validateApproveLeave = (req, res, next) => {
  const { status } = req.body;

  if (!status || !['APPROVED', 'REJECTED'].includes(status)) {
    return res.status(400).json({ message: 'Status must be APPROVED or REJECTED' });
  }

  next();
};

exports.validateLeaveType = (req, res, next) => {
  const { name, annualQuota } = req.body;

  if (!name || annualQuota === undefined) {
    return res.status(400).json({ message: 'Name and annual quota are required' });
  }

  if (annualQuota < 0) {
    return res.status(400).json({ message: 'Annual quota must be non-negative' });
  }

  next();
};

exports.validateAssignRole = (req, res, next) => {
  const { role } = req.body;

  if (!role) {
    return res.status(400).json({ message: 'Role is required' });
  }

  if (!['EMPLOYEE', 'MANAGER', 'HR'].includes(role)) {
    return res.status(400).json({ message: 'Invalid role. Must be EMPLOYEE, MANAGER, or HR' });
  }

  next();
};

exports.validateAssignManager = (req, res, next) => {
  const { managerId } = req.body;

  if (!managerId) {
    return res.status(400).json({ message: 'Manager ID is required' });
  }

  next();
};
