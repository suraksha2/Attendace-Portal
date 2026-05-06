const leaveTypeService = require('../services/leaveType.service');

exports.createLeaveType = async (req, res, next) => {
  try {
    const { name, annualQuota } = req.body;
    const leaveType = await leaveTypeService.createLeaveType(name, annualQuota);
    res.status(201).json({ leaveType });
  } catch (err) {
    next(err);
  }
};

exports.getAllLeaveTypes = async (req, res, next) => {
  try {
    const leaveTypes = await leaveTypeService.getAllLeaveTypes();
    res.status(200).json({ leaveTypes });
  } catch (err) {
    next(err);
  }
};

exports.updateLeaveType = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, annualQuota } = req.body;
    const leaveType = await leaveTypeService.updateLeaveType(id, name, annualQuota);
    res.status(200).json({ leaveType });
  } catch (err) {
    next(err);
  }
};

exports.deleteLeaveType = async (req, res, next) => {
  try {
    const { id } = req.params;
    await leaveTypeService.deleteLeaveType(id);
    res.status(200).json({ message: 'Leave type deleted successfully' });
  } catch (err) {
    next(err);
  }
};
