const { LeaveRequest, LeaveType, User } = require('../models');
const { Op } = require('sequelize');

class LeaveService {
  async applyLeave(userId, leaveTypeId, startDate, endDate, reason) {
    if (new Date(startDate) > new Date(endDate)) {
      throw new Error('End date must be after start date');
    }

    const leaveType = await LeaveType.findByPk(leaveTypeId);
    if (!leaveType) {
      throw new Error('Leave type not found');
    }

    const leaveRequest = await LeaveRequest.create({
      userId,
      leaveTypeId,
      startDate,
      endDate,
      reason,
      status: 'PENDING',
    });

    return this.getLeaveRequestById(leaveRequest.id);
  }

  async getMyLeaves(userId, status, startDate, endDate) {
    const where = { userId };

    if (status) {
      where.status = status;
    }

    if (startDate && endDate) {
      where.startDate = { [Op.between]: [startDate, endDate] };
    } else if (startDate) {
      where.startDate = { [Op.gte]: startDate };
    } else if (endDate) {
      where.endDate = { [Op.lte]: endDate };
    }

    const leaveRequests = await LeaveRequest.findAll({
      where,
      include: [
        { model: LeaveType, as: 'leaveType' },
      ],
      order: [['createdAt', 'DESC']],
    });

    return leaveRequests;
  }

  async getTeamLeaves(managerId, status, startDate, endDate) {
    const teamMembers = await User.findAll({
      where: { managerId },
      attributes: ['id'],
    });

    const userIds = teamMembers.map((u) => u.id);

    const where = { userId: { [Op.in]: userIds } };

    if (status) {
      where.status = status;
    }

    if (startDate && endDate) {
      where.startDate = { [Op.between]: [startDate, endDate] };
    } else if (startDate) {
      where.startDate = { [Op.gte]: startDate };
    } else if (endDate) {
      where.endDate = { [Op.lte]: endDate };
    }

    const leaveRequests = await LeaveRequest.findAll({
      where,
      include: [
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] },
        { model: User, as: 'approver', attributes: ['id', 'name', 'email'] },
        { model: LeaveType, as: 'leaveType' },
      ],
      order: [['createdAt', 'DESC']],
    });

    return leaveRequests;
  }

  async approveRejectLeave(leaveRequestId, managerId, status, managerRemark) {
    if (!status || !['APPROVED', 'REJECTED'].includes(status)) {
      throw new Error('Status must be APPROVED or REJECTED');
    }

    const leaveRequest = await LeaveRequest.findByPk(leaveRequestId);
    if (!leaveRequest) {
      throw new Error('Leave request not found');
    }

    if (leaveRequest.status !== 'PENDING') {
      throw new Error('Leave request already processed');
    }

    const targetUser = await User.findByPk(leaveRequest.userId);
    if (targetUser.managerId !== managerId) {
      throw new Error('Can only approve leaves of your team members');
    }

    if (leaveRequest.userId === managerId) {
      throw new Error('Cannot approve your own leave');
    }

    await leaveRequest.update({
      status,
      managerRemark,
      approvedBy: managerId,
    });

    return this.getLeaveRequestById(leaveRequestId);
  }

  async getLeaveRequestById(leaveRequestId) {
    const leaveRequest = await LeaveRequest.findByPk(leaveRequestId, {
      include: [
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] },
        { model: User, as: 'approver', attributes: ['id', 'name', 'email'] },
        { model: LeaveType, as: 'leaveType' },
      ],
    });

    return leaveRequest;
  }
}

module.exports = new LeaveService();
