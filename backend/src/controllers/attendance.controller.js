const attendanceService = require('../services/attendance.service');

exports.checkIn = async (req, res, next) => {
  try {
    const attendance = await attendanceService.checkIn(req.user.id);
    res.status(200).json({ attendance });
  } catch (err) {
    next(err);
  }
};

exports.checkOut = async (req, res, next) => {
  try {
    const attendance = await attendanceService.checkOut(req.user.id);
    res.status(200).json({ attendance });
  } catch (err) {
    next(err);
  }
};

exports.getMyAttendance = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;
    const attendances = await attendanceService.getMyAttendance(
      req.user.id,
      startDate,
      endDate
    );
    res.status(200).json({ attendances });
  } catch (err) {
    next(err);
  }
};

exports.getTeamAttendance = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;
    const attendances = await attendanceService.getTeamAttendance(
      req.user.id,
      startDate,
      endDate
    );
    res.status(200).json({ attendances });
  } catch (err) {
    next(err);
  }
};

exports.getAllAttendance = async (req, res, next) => {
  try {
    const { startDate, endDate, userId } = req.query;
    const attendances = await attendanceService.getAllAttendance(
      startDate,
      endDate,
      userId
    );
    res.status(200).json({ attendances });
  } catch (err) {
    next(err);
  }
};
