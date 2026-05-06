const { User } = require('../models');
const bcrypt = require('bcryptjs');

class UserService {
  async createUser(name, email, password, role, managerId) {
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      throw new Error('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    if (role === 'EMPLOYEE' && !managerId) {
      throw new Error('Manager ID is required for employees');
    }

    if (managerId) {
      const manager = await User.findByPk(managerId);
      if (!manager) {
        throw new Error('Manager not found');
      }
    }

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      managerId,
    });

    const userResponse = user.toJSON();
    delete userResponse.password;

    return userResponse;
  }

  async deactivateUser(userId) {
    const user = await User.findByPk(userId);
    if (!user) {
      throw new Error('User not found');
    }

    await user.update({ isActive: false });

    const userResponse = user.toJSON();
    delete userResponse.password;

    return userResponse;
  }

  async assignRole(userId, role) {
    const user = await User.findByPk(userId);
    if (!user) {
      throw new Error('User not found');
    }

    if (!['EMPLOYEE', 'MANAGER', 'HR'].includes(role)) {
      throw new Error('Invalid role');
    }

    await user.update({ role });

    const userResponse = user.toJSON();
    delete userResponse.password;

    return userResponse;
  }

  async assignManager(userId, managerId) {
    const user = await User.findByPk(userId);
    if (!user) {
      throw new Error('User not found');
    }

    const manager = await User.findByPk(managerId);
    if (!manager) {
      throw new Error('Manager not found');
    }

    if (manager.role !== 'MANAGER') {
      throw new Error('Assigned manager must have MANAGER role');
    }

    if (userId === managerId) {
      throw new Error('User cannot be their own manager');
    }

    await user.update({ managerId });

    const userResponse = user.toJSON();
    delete userResponse.password;

    return userResponse;
  }

  async getAllUsers() {
    const users = await User.findAll({
      attributes: { exclude: ['password'] },
      include: [
        {
          model: User,
          as: 'manager',
          attributes: ['id', 'name', 'email'],
        },
      ],
    });

    return users;
  }
}

module.exports = new UserService();
