/**
 * setup_db.js
 * ─────────────────────────────────────────────────────────────
 * Connects to the configured MySQL database (local or Railway cloud),
 * runs the schema SQL, and seeds default roles + users.
 *
 * Usage:
 *   node setup_db.js
 * ─────────────────────────────────────────────────────────────
 */

const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

// Load env manually so this works without dotenvx
require('dotenv').config();

const isCloud = !!process.env.MYSQL_URL || process.env.DB_HOST !== 'localhost';

const dbConfig = process.env.MYSQL_URL ? {
  uri: process.env.MYSQL_URL
} : {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  port: parseInt(process.env.DB_PORT || '3306', 10),
  database: process.env.DB_NAME || 'railway',
  ssl: (process.env.DB_HOST && process.env.DB_HOST !== 'localhost')
    ? { rejectUnauthorized: false }
    : undefined
};

async function setup() {
  let connection;
  try {
    const connectConfig = { ...dbConfig };
    if (!dbConfig.host || dbConfig.host === 'localhost') {
      delete connectConfig.database;
    }
    console.log(`\n🔌 Connecting to MySQL at ${connectConfig.host || 'URL'}:${connectConfig.port || ''}...`);
    connection = await mysql.createConnection(connectConfig);
    console.log(`✅ Connected to MySQL server.`);

    // If connecting to a local server without the DB, create it first
    if (!dbConfig.host || dbConfig.host === 'localhost') {
      const dbName = process.env.DB_NAME || 'restaurantpos';
      console.log(`📦 Creating database "${dbName}" if not exists...`);
      await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
      await connection.query(`USE \`${dbName}\``);
      console.log(`✅ Database ready: ${dbName}`);
    }

    // ── Schema ────────────────────────────────────────────────
    const schemaPath = path.join(__dirname, 'sql', 'schema.sql');
    console.log(`\n📄 Loading schema from ${schemaPath} ...`);
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');

    // Disable FK checks, execute each statement, re-enable
    await connection.query('SET FOREIGN_KEY_CHECKS = 0');

    const stmts = schemaSql
      .replace(/--[^\n]*/g, '')            // remove SQL comments
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    let executed = 0;
    for (const stmt of stmts) {
      try {
        await connection.query(stmt);
        executed++;
      } catch (e) {
        // Duplicate column / already exists warnings – safe to ignore
        if (!e.message.includes('Duplicate') && !e.message.includes('already exists')) {
          console.warn(`  ⚠ Skipping stmt: ${e.message.substring(0, 80)}`);
        }
      }
    }

    await connection.query('SET FOREIGN_KEY_CHECKS = 1');
    console.log(`✅ Schema applied (${executed} statements executed).`);

    // ── Roles Seeding ─────────────────────────────────────────
    console.log('\n🌱 Seeding roles...');
    const roles = [
      ['admin',    'Full System Access'],
      ['manager',  'Operational Control'],
      ['waiter',   'Order Handling'],
      ['chef',     'Kitchen Operations'],
      ['cashier',  'Billing & Payments'],
      ['customer', 'QR Ordering & Guest Access'],
    ];
    for (const [name, desc] of roles) {
      await connection.query(
        'INSERT IGNORE INTO roles (role_name, description) VALUES (?, ?)',
        [name, desc]
      );
    }
    console.log('✅ Roles seeded.');

    // ── Users Seeding ─────────────────────────────────────────
    console.log('\n👤 Seeding default users...');
    const userDefs = [
      { name: 'System Admin',    email: 'admin@gilahouse.com',    pass: 'Admin@123',    roleId: 1 },
      { name: 'Kitchen Manager', email: 'manager@gilahouse.com',  pass: 'Manager@123',  roleId: 2 },
      { name: 'Service Waiter',  email: 'waiter@gilahouse.com',   pass: 'Waiter@123',   roleId: 3 },
      { name: 'Head Chef',       email: 'chef@gilahouse.com',     pass: 'Chef@123',     roleId: 4 },
      { name: 'Billing Cashier', email: 'cashier@gilahouse.com',  pass: 'Cashier@123',  roleId: 5 },
      { name: 'Guest Customer',  email: 'customer@gilahouse.com', pass: 'Customer@123', roleId: 6 },
    ];

    for (const u of userDefs) {
      const hash = await bcrypt.hash(u.pass, 10);
      await connection.query(
        'INSERT IGNORE INTO users (full_name, email, password, role_id, status) VALUES (?, ?, ?, ?, "active")',
        [u.name, u.email, hash, u.roleId]
      );
    }
    console.log('✅ Users seeded.');

    console.log('\n🎉 Database setup completed successfully!\n');
  } catch (err) {
    console.error('\n❌ Database setup failed:');
    console.error('  Code   :', err.code);
    console.error('  Message:', err.message);
    process.exit(1);
  } finally {
    if (connection) await connection.end();
    process.exit(0);
  }
}

setup();
