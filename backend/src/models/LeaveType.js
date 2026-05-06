'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class LeaveType extends Model {
    static associate(models) {
      LeaveType.hasMany(models.LeaveRequest, {
        foreignKey: 'leaveTypeId',
        as: 'leaveRequests',
        onDelete: 'RESTRICT',
      });
    }
  }

  LeaveType.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      annualQuota: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
    },
    {
      sequelize,
      modelName: 'LeaveType',
      tableName: 'LeaveTypes',
      timestamps: true,
    }
  );

  return LeaveType;
};
