require('dotenv').config();
const { sequelize } = require('./src/models');
const bcrypt = require('bcryptjs');

async function setupDatabase() {
  try {
    console.log('Connecting to database...');
    await sequelize.authenticate();
    console.log('✅ Database connected');

    console.log('Creating tables...');
    await sequelize.sync({ force: false });
    console.log('✅ Tables created');

    // Check if users exist, if not seed them
    const { User, LeaveType } = require('./src/models');
    const userCount = await User.count();
    
    if (userCount === 0) {
      console.log('Seeding initial data...');
      const hashedPassword = await bcrypt.hash('password123', 10);

      // Create users
      await User.create({
        name: 'HR Admin',
        email: 'hr@example.com',
        password: hashedPassword,
        role: 'HR',
        isActive: true,
      });

      const manager = await User.create({
        name: 'Manager',
        email: 'manager@example.com',
        password: hashedPassword,
        role: 'MANAGER',
        isActive: true,
      });

      await User.create({
        name: 'Alice Johnson',
        email: 'alice@example.com',
        password: hashedPassword,
        role: 'EMPLOYEE',
        managerId: manager.id,
        isActive: true,
      });

      await User.create({
        name: 'Bob Smith',
        email: 'bob@example.com',
        password: hashedPassword,
        role: 'EMPLOYEE',
        managerId: manager.id,
        isActive: true,
      });

      // Create leave types
      await LeaveType.bulkCreate([
        { name: 'Sick Leave', annualQuota: 12 },
        { name: 'Casual Leave', annualQuota: 10 },
        { name: 'Annual Leave', annualQuota: 20 },
        { name: 'Maternity Leave', annualQuota: 90 },
        { name: 'Paternity Leave', annualQuota: 15 },
      ]);

      console.log('✅ Seed data inserted');
    } else {
      console.log('✅ Seed data already exists');
    }

    console.log('\n✅ Database setup complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Setup failed:', error.message);
    process.exit(1);
  }
}

setupDatabase();
