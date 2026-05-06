const { LeaveType } = require('../models');

class LeaveTypeService {
  async createLeaveType(name, annualQuota) {
    const existingType = await LeaveType.findOne({ where: { name } });
    if (existingType) {
      throw new Error('Leave type with this name already exists');
    }

    const leaveType = await LeaveType.create({
      name,
      annualQuota,
    });

    return leaveType;
  }

  async getAllLeaveTypes() {
    const leaveTypes = await LeaveType.findAll({
      order: [['name', 'ASC']],
    });

    return leaveTypes;
  }

  async updateLeaveType(id, name, annualQuota) {
    const leaveType = await LeaveType.findByPk(id);
    if (!leaveType) {
      throw new Error('Leave type not found');
    }

    if (name && name !== leaveType.name) {
      const existingType = await LeaveType.findOne({ where: { name } });
      if (existingType) {
        throw new Error('Leave type with this name already exists');
      }
    }

    const updateData = {};
    if (name) updateData.name = name;
    if (annualQuota !== undefined) updateData.annualQuota = annualQuota;

    await leaveType.update(updateData);

    return leaveType;
  }

  async deleteLeaveType(id) {
    const leaveType = await LeaveType.findByPk(id);
    if (!leaveType) {
      throw new Error('Leave type not found');
    }

    await leaveType.destroy();

    return { message: 'Leave type deleted successfully' };
  }
}

module.exports = new LeaveTypeService();
