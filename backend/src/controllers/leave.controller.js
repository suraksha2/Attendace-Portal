const leaveService = require('../services/leave.service');

exports.applyLeave = async (req, res, next) => {
  try {
    const { leaveTypeId, startDate, endDate, reason } = req.body;
    const leaveRequest = await leaveService.applyLeave(
      req.user.id,
      leaveTypeId,
      startDate,
      endDate,
      reason
    );
    res.status(201).json({ leaveRequest });
  } catch (err) {
    next(err);
  }
};

exports.getMyLeaves = async (req, res, next) => {
  try {
    const { status, startDate, endDate } = req.query;
    const leaveRequests = await leaveService.getMyLeaves(
      req.user.id,
      status,
      startDate,
      endDate
    );
    res.status(200).json({ leaveRequests });
  } catch (err) {
    next(err);
  }
};

exports.getTeamLeaves = async (req, res, next) => {
  try {
    const { status, startDate, endDate } = req.query;
    const leaveRequests = await leaveService.getTeamLeaves(
      req.user.id,
      status,
      startDate,
      endDate
    );
    res.status(200).json({ leaveRequests });
  } catch (err) {
    next(err);
  }
};

exports.approveRejectLeave = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, managerRemark } = req.body;
    const leaveRequest = await leaveService.approveRejectLeave(
      id,
      req.user.id,
      status,
      managerRemark
    );
    res.status(200).json({ leaveRequest });
  } catch (err) {
    next(err);
  }
};
