'use strict';

const bcrypt = require('bcryptjs');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const passwordHash = await bcrypt.hash('password123', 10);

    await queryInterface.bulkInsert(
      'Users',
      [
        {
          id: 1,
          name: 'HR Admin',
          email: 'hr@example.com',
          password: passwordHash,
          role: 'HR',
          managerId: null,
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'Manager John',
          email: 'manager@example.com',
          password: passwordHash,
          role: 'MANAGER',
          managerId: null,
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 3,
          name: 'Employee Alice',
          email: 'alice@example.com',
          password: passwordHash,
          role: 'EMPLOYEE',
          managerId: 2,
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 4,
          name: 'Employee Bob',
          email: 'bob@example.com',
          password: passwordHash,
          role: 'EMPLOYEE',
          managerId: 2,
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Users', null, {});
  },
};
