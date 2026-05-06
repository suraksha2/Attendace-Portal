require('dotenv').config();

const app = require('./app');
const { sequelize } = require('./models');

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection established.');
    
    // Sync tables if they don't exist
    await sequelize.sync({ alter: false });
    console.log('✅ Database tables synced.');
  } catch (err) {
    console.error('❌ Unable to connect to the database:', err.message);
  }

  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`   Health check: http://localhost:${PORT}/api/health`);
  });
})();
