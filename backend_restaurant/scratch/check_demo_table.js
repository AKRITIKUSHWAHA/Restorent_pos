const pool = require('../src/database/connection');

async function check() {
  try {
    const [rows] = await pool.execute('SHOW TABLES LIKE "demo_requests"');
    console.log('demo_requests Table Check Result:', rows);
    
    if (rows.length > 0) {
      const [desc] = await pool.execute('DESCRIBE demo_requests');
      console.log('demo_requests Fields:', desc);
    }
  } catch (err) {
    console.error('Check failed:', err.message);
  } finally {
    process.exit(0);
  }
}

check();
