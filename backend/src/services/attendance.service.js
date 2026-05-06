const { Attendance, User } = require('../models');
const { Op } = require('sequelize');

class AttendanceService {
  async checkIn(userId) {
    const today = new Date().toISOString().split('T')[0];

    const existingAttendance = await Attendance.findOne({
      where: { userId, date: today },
    });

    if (existingAttendance) {
      if (existingAttendance.checkIn) {
        throw new Error('Already checked in today');
      }
      await existingAttendance.update({ checkIn: new Date().toTimeString().split(' ')[0] });
      return existingAttendance;
    }

    const attendance = await Attendance.create({
      userId,
      date: today,
      checkIn: new Date().toTimeString().split(' ')[0],
    });

    return attendance;
  }

  async checkOut(userId) {
    const today = new Date().toISOString().split('T')[0];

    const attendance = await Attendance.findOne({
      where: { userId, date: today },
    });

    if (!attendance) {
      throw new Error('No check-in found for today');
    }

    if (attendance.checkOut) {
      throw new Error('Already checked out today');
    }

    await attendance.update({ checkOut: new Date().toTimeString().split(' ')[0] });

    return attendance;
  }

  async getMyAttendance(userId, startDate, endDate) {
    const where = { userId };

    if (startDate && endDate) {
      where.date = { [Op.between]: [startDate, endDate] };
    } else if (startDate) {
      where.date = { [Op.gte]: startDate };
    } else if (endDate) {
      where.date = { [Op.lte]: endDate };
    }

    const attendances = await Attendance.findAll({
      where,
      order: [['date', 'DESC']],
    });

    return attendances;
  }

  async getTeamAttendance(managerId, startDate, endDate) {
    const teamMembers = await User.findAll({
      where: { managerId },
      attributes: ['id'],
    });

    const userIds = teamMembers.map((u) => u.id);

    const where = { userId: { [Op.in]: userIds } };

    if (startDate && endDate) {
      where.date = { [Op.between]: [startDate, endDate] };
    } else if (startDate) {
      where.date = { [Op.gte]: startDate };
    } else if (endDate) {
      where.date = { [Op.lte]: endDate };
    }

    const attendances = await Attendance.findAll({
      where,
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'name', 'email'],
        },
      ],
      order: [['date', 'DESC']],
    });

    return attendances;
  }

  async getAllAttendance(startDate, endDate, userId) {
    const where = {};

    if (userId) {
      where.userId = userId;
    }

    if (startDate && endDate) {
      where.date = { [Op.between]: [startDate, endDate] };
    } else if (startDate) {
      where.date = { [Op.gte]: startDate };
    } else if (endDate) {
      where.date = { [Op.lte]: endDate };
    }

    const attendances = await Attendance.findAll({
      where,
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'name', 'email', 'role'],
        },
      ],
      order: [['date', 'DESC']],
    });

    return attendances;
  }
}

module.exports = new AttendanceService();
