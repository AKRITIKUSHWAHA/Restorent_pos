const pool = require('../database/connection');

async function migrate() {
  try {
    console.log('Running demo request schema migrations...');
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS demo_requests (
        id INT AUTO_INCREMENT PRIMARY KEY,
        fullName VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50),
        serviceName VARCHAR(255),
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);
    console.log('demo_requests table checked/created successfully.');
  } catch (error) {
    console.error('Demo request migration failed:', error.message);
    throw error;
  }
}

module.exports = migrate;
