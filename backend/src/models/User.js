'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      User.hasMany(models.Attendance, {
        foreignKey: 'userId',
        as: 'attendances',
        onDelete: 'CASCADE',
      });

      User.hasMany(models.LeaveRequest, {
        foreignKey: 'userId',
        as: 'leaveRequests',
        onDelete: 'CASCADE',
      });

      User.belongsTo(User, {
        foreignKey: 'managerId',
        as: 'manager',
        onDelete: 'SET NULL',
      });

      User.hasMany(User, {
        foreignKey: 'managerId',
        as: 'subordinates',
        onDelete: 'SET NULL',
      });

      User.hasMany(models.LeaveRequest, {
        foreignKey: 'approvedBy',
        as: 'approvedLeaveRequests',
        onDelete: 'SET NULL',
      });
    }
  }

  User.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true,
        },
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      role: {
        type: DataTypes.ENUM('EMPLOYEE', 'MANAGER', 'HR'),
        allowNull: false,
        defaultValue: 'EMPLOYEE',
      },
      managerId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Users',
          key: 'id',
        },
      },
      isActive: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
    },
    {
      sequelize,
      modelName: 'User',
      tableName: 'Users',
      timestamps: true,
    }
  );

  return User;
};
