const express = require('express');
const router = express.Router();
const { syncTicketUpdate } = require('./support.controller');
const db = require('../../database/connection');

/**
 * Middleware: Verify x-internal-api-key header
 */
const verifyInternalKey = (req, res, next) => {
  const key = req.headers['x-internal-api-key'];
  if (!key || key !== process.env.INTERNAL_API_KEY) {
    return res.status(401).json({ success: false, message: 'Unauthorized: invalid internal API key.' });
  }
  next();
};

// POST /api/internal/support/sync
router.post('/support/sync', verifyInternalKey, syncTicketUpdate);

/**
 * POST /api/internal/provision-company
 * Creates a new company and primary admin user (called by Super Admin on plan purchase)
 */
router.post('/provision-company', verifyInternalKey, async (req, res) => {
  const { companyName, email, password, phone, planName } = req.body;

  if (!companyName || !email || !password) {
    return res.status(400).json({ success: false, message: 'companyName, email, and password are required.' });
  }

  try {
    // Check if company/email already exists
    const [existing] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing && existing.length > 0) {
      return res.status(409).json({ success: false, message: 'A user with this email already exists.' });
    }

    const bcrypt = require('bcryptjs');
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert company record
    const [companyResult] = await db.query(
      `INSERT INTO companies (name, phone, plan_name, status, created_at)
       VALUES (?, ?, ?, 'active', NOW())`,
      [companyName, phone || '', planName || 'Trial']
    );
    const companyId = companyResult.insertId;

    // Insert admin user for this company
    const [userResult] = await db.query(
      `INSERT INTO users (name, email, password, role_name, company_id, status, created_at)
       VALUES (?, ?, ?, 'admin', ?, 'active', NOW())`,
      [companyName + ' Admin', email, hashedPassword, companyId]
    );
    const userId = userResult.insertId;

    return res.status(201).json({
      success: true,
      message: 'Company provisioned successfully',
      companyId,
      userId,
    });
  } catch (error) {
    console.error('[Provision] error:', error);
    return res.status(500).json({ success: false, message: 'Provisioning failed: ' + error.message });
  }
});

/**
 * POST /api/internal/toggle-status
 * Activates or suspends a company account by email (called by Super Admin)
 */
router.post('/toggle-status', verifyInternalKey, async (req, res) => {
  const { email, status } = req.body;

  if (!email || !status) {
    return res.status(400).json({ success: false, message: 'email and status are required.' });
  }

  const allowedStatuses = ['active', 'suspended', 'inactive'];
  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({ success: false, message: `status must be one of: ${allowedStatuses.join(', ')}` });
  }

  try {
    // Get user's company_id
    const [users] = await db.query('SELECT company_id FROM users WHERE email = ?', [email]);
    if (!users || users.length === 0) {
      return res.status(404).json({ success: false, message: 'No user found with this email.' });
    }

    const companyId = users[0].company_id;

    // Update company status
    await db.query('UPDATE companies SET status = ? WHERE id = ?', [status, companyId]);

    // Also update user status
    await db.query('UPDATE users SET status = ? WHERE company_id = ?', [status, companyId]);

    return res.json({
      success: true,
      message: `Company status successfully updated to ${status}`,
    });
  } catch (error) {
    console.error('[ToggleStatus] error:', error);
    return res.status(500).json({ success: false, message: 'Status update failed: ' + error.message });
  }
});

module.exports = router;
