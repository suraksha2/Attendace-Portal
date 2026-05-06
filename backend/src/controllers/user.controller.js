const userService = require('../services/user.service');

exports.createUser = async (req, res, next) => {
  try {
    const { name, email, password, role, managerId } = req.body;
    const user = await userService.createUser(name, email, password, role, managerId);
    res.status(201).json({ user });
  } catch (err) {
    next(err);
  }
};

exports.deactivateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await userService.deactivateUser(id);
    res.status(200).json({ user });
  } catch (err) {
    next(err);
  }
};

exports.assignRole = async (req, res, next) => {
  try {
    const { userId, role } = req.body;
    const user = await userService.assignRole(userId, role);
    res.status(200).json({ user });
  } catch (err) {
    next(err);
  }
};

exports.assignManager = async (req, res, next) => {
  try {
    const { userId, managerId } = req.body;
    const user = await userService.assignManager(userId, managerId);
    res.status(200).json({ user });
  } catch (err) {
    next(err);
  }
};

exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await userService.getAllUsers();
    res.status(200).json({ users });
  } catch (err) {
    next(err);
  }
};
