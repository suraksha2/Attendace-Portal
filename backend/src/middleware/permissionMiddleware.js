const { User, Attendance, LeaveRequest } = require('../models');

exports.canAccessAttendance = async (req, res, next) => {
  try {
    const { id: attendanceId } = req.params;
    const userRole = req.user.role;
    const userId = req.user.id;

    if (userRole === 'HR') {
      return next();
    }

    if (userRole === 'MANAGER') {
      const attendance = await Attendance.findByPk(attendanceId);
      if (!attendance) {
        return res.status(404).json({ message: 'Attendance record not found' });
      }

      const targetUser = await User.findByPk(attendance.userId);
      if (targetUser.managerId === userId) {
        return next();
      }

      if (attendance.userId === userId) {
        return next();
      }

      return res.status(403).json({ message: 'Cannot access this attendance record' });
    }

    if (userRole === 'EMPLOYEE') {
      const attendance = await Attendance.findByPk(attendanceId);
      if (!attendance) {
        return res.status(404).json({ message: 'Attendance record not found' });
      }

      if (attendance.userId !== userId) {
        return res.status(403).json({ message: 'Cannot access others\' attendance' });
      }

      return next();
    }

    return res.status(403).json({ message: 'Insufficient permissions' });
  } catch (err) {
    next(err);
  }
};

exports.canViewAttendanceList = async (req, res, next) => {
  const userRole = req.user.role;
  const userId = req.user.id;

  if (userRole === 'HR') {
    return next();
  }

  if (userRole === 'MANAGER') {
    req.filterTeam = true;
    req.managerId = userId;
    return next();
  }

  if (userRole === 'EMPLOYEE') {
    req.filterOwn = true;
    req.userId = userId;
    return next();
  }

  return res.status(403).json({ message: 'Insufficient permissions' });
};

exports.canAccessLeaveRequest = async (req, res, next) => {
  try {
    const { id: leaveRequestId } = req.params;
    const userRole = req.user.role;
    const userId = req.user.id;

    if (userRole === 'HR') {
      const leaveRequest = await LeaveRequest.findByPk(leaveRequestId);
      if (!leaveRequest) {
        return res.status(404).json({ message: 'Leave request not found' });
      }
      return next();
    }

    if (userRole === 'MANAGER') {
      const leaveRequest = await LeaveRequest.findByPk(leaveRequestId);
      if (!leaveRequest) {
        return res.status(404).json({ message: 'Leave request not found' });
      }

      const targetUser = await User.findByPk(leaveRequest.userId);
      if (targetUser.managerId === userId) {
        return next();
      }

      if (leaveRequest.userId === userId) {
        return next();
      }

      return res.status(403).json({ message: 'Cannot access this leave request' });
    }

    if (userRole === 'EMPLOYEE') {
      const leaveRequest = await LeaveRequest.findByPk(leaveRequestId);
      if (!leaveRequest) {
        return res.status(404).json({ message: 'Leave request not found' });
      }

      if (leaveRequest.userId !== userId) {
        return res.status(403).json({ message: 'Cannot access others\' leave requests' });
      }

      return next();
    }

    return res.status(403).json({ message: 'Insufficient permissions' });
  } catch (err) {
    next(err);
  }
};

exports.canViewLeaveList = async (req, res, next) => {
  const userRole = req.user.role;
  const userId = req.user.id;

  if (userRole === 'HR') {
    return next();
  }

  if (userRole === 'MANAGER') {
    req.filterTeam = true;
    req.managerId = userId;
    return next();
  }

  if (userRole === 'EMPLOYEE') {
    req.filterOwn = true;
    req.userId = userId;
    return next();
  }

  return res.status(403).json({ message: 'Insufficient permissions' });
};

exports.canApproveLeave = async (req, res, next) => {
  try {
    const { id: leaveRequestId } = req.params;
    const userRole = req.user.role;
    const userId = req.user.id;

    if (userRole !== 'MANAGER') {
      return res.status(403).json({ message: 'Only managers can approve leave' });
    }

    const leaveRequest = await LeaveRequest.findByPk(leaveRequestId);
    if (!leaveRequest) {
      return res.status(404).json({ message: 'Leave request not found' });
    }

    if (leaveRequest.userId === userId) {
      return res.status(403).json({ message: 'Cannot approve your own leave' });
    }

    const targetUser = await User.findByPk(leaveRequest.userId);
    if (targetUser.managerId !== userId) {
      return res.status(403).json({ message: 'Can only approve leaves of your team members' });
    }

    return next();
  } catch (err) {
    next(err);
  }
};

exports.canManageUsers = (req, res, next) => {
  if (req.user.role !== 'HR') {
    return res.status(403).json({ message: 'Only HR can manage users' });
  }
  next();
};

exports.canManageLeaveTypes = (req, res, next) => {
  if (req.user.role !== 'HR') {
    return res.status(403).json({ message: 'Only HR can manage leave types' });
  }
  next();
};
