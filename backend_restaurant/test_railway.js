const mysql = require('mysql2/promise');

const config = {
  host: 'yamabiko.proxy.rlwy.net',
  user: 'root',
  password: 'tmOugXQQCXhTFCTsLwCDtysrGFvdgPde',
  port: 15098,
  database: 'railway'
};

async function run() {
  try {
    console.log('Connecting to Railway DB...');
    const conn = await mysql.createConnection(config);
    console.log('Connected to Railway DB successfully!');
    const [rows] = await conn.query('SELECT 1 + 1 AS result');
    console.log('Query result:', rows);
    await conn.end();
  } catch (err) {
    console.error('Connection failed:', err);
  }
}

run();
