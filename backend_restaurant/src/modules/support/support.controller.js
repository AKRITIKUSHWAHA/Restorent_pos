const db = require('../../database/connection');
const axios = require('axios');

/**
 * Generate a unique ticket number
 */
const generateTicketNumber = () => {
  const timestamp = Date.now().toString().slice(-6);
  const rand = Math.floor(Math.random() * 900 + 100);
  return `TKT-PUB-${timestamp}-${rand}`;
};

/**
 * POST /api/support/public-ticket
 * Public endpoint — no auth required
 * Creates a support ticket and syncs to Super Admin
 */
const createPublicTicket = async (req, res) => {
  const { name, phone, email, category, subject, description } = req.body;

  if (!name || !subject || !description) {
    return res.status(400).json({
      success: false,
      message: 'Name, subject, and description are required.',
    });
  }

  const ticketNumber = generateTicketNumber();
  const fullDescription = `Name: ${name}\nPhone: ${phone || 'N/A'}\nEmail: ${email || 'N/A'}\n\nDetails: ${description}`;

  try {
    // 1. Insert into local DB
    const [ticketResult] = await db.query(
      `INSERT INTO support_tickets
        (ticket_number, company_id, company_name, project_name, user_id, subject, category, priority, description, status)
       VALUES (?, 0, 'Public Inquiry', 'Restaurant SaaS', 0, ?, ?, 'Medium', ?, 'Open')`,
      [ticketNumber, subject, category || 'General Support', fullDescription]
    );

    const ticketId = ticketResult.insertId;

    // 2. Insert initial message
    await db.query(
      `INSERT INTO ticket_messages (ticket_id, sender_type, sender_id, message) VALUES (?, 'client', 0, ?)`,
      [ticketId, fullDescription]
    );

    // 3. Async sync to Super Admin (fire and forget — don't block response)
    const superAdminUrl = process.env.SUPERADMIN_API_URL;
    const internalKey = process.env.INTERNAL_API_KEY;

    if (superAdminUrl && internalKey) {
      axios.post(
        `${superAdminUrl}/support/create-ticket`,
        {
          ticketNumber,
          companyId: 0,
          companyName: 'Public Inquiry',
          userId: 0,
          subject: `[Public Ticket] ${subject}`,
          category: category || 'General Support',
          priority: 'Medium',
          description: fullDescription,
          projectName: 'Restaurant SaaS',
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'x-internal-api-key': internalKey,
          },
          timeout: 8000,
        }
      ).catch((err) => {
        console.warn('[Support Sync] Failed to sync ticket to Super Admin:', err.message);
      });
    }

    return res.status(201).json({
      success: true,
      message: 'Your support ticket has been raised successfully. Our team will contact you shortly.',
      ticketNumber,
    });
  } catch (error) {
    console.error('[Support] createPublicTicket error:', error);
    return res.status(500).json({ success: false, message: 'Failed to create support ticket.' });
  }
};

/**
 * POST /api/internal/support/sync
 * Internal endpoint — protected by x-internal-api-key header
 * Receives status/reply updates from Super Admin
 */
const syncTicketUpdate = async (req, res) => {
  const { action, ticketNumber, reply, status } = req.body;

  if (!action || !ticketNumber) {
    return res.status(400).json({ success: false, message: 'action and ticketNumber are required.' });
  }

  try {
    const [rows] = await db.query(
      'SELECT * FROM support_tickets WHERE ticket_number = ?',
      [ticketNumber]
    );

    if (!rows || rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Ticket not found.' });
    }

    const ticket = rows[0];

    if (action === 'reply' && reply) {
      // Insert admin reply message
      await db.query(
        `INSERT INTO ticket_messages (ticket_id, sender_type, sender_id, message) VALUES (?, 'admin', 0, ?)`,
        [ticket.id, reply]
      );
      // Set status to Waiting For Client
      await db.query(
        `UPDATE support_tickets SET status = 'Waiting For Client', updated_at = NOW() WHERE id = ?`,
        [ticket.id]
      );
    } else if (action === 'status' && status) {
      await db.query(
        `UPDATE support_tickets SET status = ?, updated_at = NOW() WHERE id = ?`,
        [status, ticket.id]
      );
    } else {
      return res.status(400).json({ success: false, message: 'Invalid action or missing fields.' });
    }

    return res.json({ success: true, message: 'Sync successful.' });
  } catch (error) {
    console.error('[Support Sync] syncTicketUpdate error:', error);
    return res.status(500).json({ success: false, message: 'Sync failed.' });
  }
};

/**
 * Find a user in the SQL users table by email.
 * If not found, dynamically mirror the MongoDB user details into SQL users table.
 */
const getOrCreateSqlUser = async (mongoUser) => {
  const { email, full_name, role_name } = mongoUser;
  
  // 1. Look for user by email (case-insensitive)
  const [rows] = await db.query(
    'SELECT id, company_id FROM users WHERE LOWER(email) = LOWER(?)',
    [email]
  );
  
  if (rows && rows.length > 0) {
    return rows[0];
  }
  
  // 2. Resolve role_id in MySQL
  let roleId = null;
  if (role_name) {
    const [roleRows] = await db.query(
      'SELECT id FROM roles WHERE LOWER(role_name) = LOWER(?)',
      [role_name]
    );
    if (roleRows && roleRows.length > 0) {
      roleId = roleRows[0].id;
    }
  }
  
  // If roleId not resolved, default to customer (role_id = 6) or query customer role
  if (!roleId) {
    const [roleRows] = await db.query(
      'SELECT id FROM roles WHERE LOWER(role_name) = ?',
      ['customer']
    );
    roleId = roleRows && roleRows.length > 0 ? roleRows[0].id : 6;
  }
  
  // 3. Mirror the user in SQL users table
  const dummyPassword = 'SQL_MIRROR_NO_LOGIN';
  const [insertResult] = await db.query(
    `INSERT INTO users (full_name, email, password, role_id, status, company_id, createdAt)
     VALUES (?, ?, ?, ?, 'active', ?, NOW())`,
    [full_name || 'Ticketing User', email, dummyPassword, roleId, mongoUser.company_id || null]
  );
  
  return {
    id: insertResult.insertId,
    company_id: mongoUser.company_id || null
  };
};

/**
 * GET /api/support/my-tickets
 * Fetches all tickets created by the logged-in user.
 */
const getMyTickets = async (req, res) => {
  try {
    const sqlUser = await getOrCreateSqlUser(req.user);
    
    const [tickets] = await db.query(
      `SELECT id, ticket_number, subject, category, priority, status, created_at
       FROM tickets
       WHERE sender_id = ?
       ORDER BY created_at DESC`,
      [sqlUser.id]
    );
    
    return res.json({ tickets });
  } catch (error) {
    console.error('[Support] getMyTickets error:', error);
    return res.status(500).json({ success: false, message: 'Failed to fetch your tickets.' });
  }
};

/**
 * GET /api/support/company-tickets
 * Fetches all tickets raised by employees belonging to the logged-in Admin's company.
 */
const getCompanyTickets = async (req, res) => {
  try {
    const sqlUser = await getOrCreateSqlUser(req.user);
    const companyId = sqlUser.company_id || req.user.company_id;
    
    if (!companyId) {
      return res.status(400).json({
        success: false,
        message: 'No company associated with this account.'
      });
    }
    
    const [tickets] = await db.query(
      `SELECT id, ticket_number, sender_name, sender_role, subject, category, priority, status, created_at
       FROM tickets
       WHERE company_id = ?
       ORDER BY created_at DESC`,
      [companyId]
    );
    
    return res.json({ tickets });
  } catch (error) {
    console.error('[Support] getCompanyTickets error:', error);
    return res.status(500).json({ success: false, message: 'Failed to fetch company tickets.' });
  }
};

/**
 * GET /api/support/ticket/:id
 * Fetches the ticket details and its message history timeline.
 */
const getTicketDetails = async (req, res) => {
  try {
    const ticketId = req.params.id;
    
    const [ticketRows] = await db.query(
      'SELECT * FROM tickets WHERE id = ?',
      [ticketId]
    );
    
    if (!ticketRows || ticketRows.length === 0) {
      return res.status(404).json({ success: false, message: 'Ticket not found.' });
    }
    
    const [messages] = await db.query(
      `SELECT id, message, sender_type, created_at
       FROM ticket_messages
       WHERE ticket_id = ?
       ORDER BY created_at ASC`,
      [ticketId]
    );
    
    return res.json({
      success: true,
      ticket: ticketRows[0],
      messages
    });
  } catch (error) {
    console.error('[Support] getTicketDetails error:', error);
    return res.status(500).json({ success: false, message: 'Failed to fetch ticket messages.' });
  }
};

/**
 * POST /api/support/create-ticket
 * Payload: { subject, category, priority, description }
 */
const createTicket = async (req, res) => {
  const { subject, category, priority, description } = req.body;
  
  if (!subject || !category || !priority || !description) {
    return res.status(400).json({
      success: false,
      message: 'Subject, category, priority, and description are required.'
    });
  }
  
  try {
    const sqlUser = await getOrCreateSqlUser(req.user);
    const companyId = sqlUser.company_id || req.user.company_id || null;
    
    const randNum = Math.floor(10000 + Math.random() * 90000);
    const ticketNumber = `TKT-${randNum}`;
    
    const [ticketResult] = await db.query(
      `INSERT INTO tickets (ticket_number, sender_id, sender_name, sender_role, company_id, subject, category, priority, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Open', NOW(), NOW())`,
      [
        ticketNumber,
        sqlUser.id,
        req.user.full_name || 'Ticketing User',
        req.user.role_name || 'customer',
        companyId,
        subject,
        category,
        priority
      ]
    );
    
    const ticketId = ticketResult.insertId;
    
    let senderType = 'employee';
    const role = (req.user.role_name || '').toLowerCase();
    if (role === 'admin' || role === 'manager') {
      senderType = 'admin';
    } else if (role === 'customer' || role === 'guest') {
      senderType = 'client';
    }
    
    await db.query(
      `INSERT INTO ticket_messages (ticket_id, sender_id, sender_type, message, created_at)
       VALUES (?, ?, ?, ?, NOW())`,
      [ticketId, sqlUser.id, senderType, description]
    );
    
    return res.status(201).json({
      success: true,
      ticket: {
        id: ticketId,
        ticket_number: ticketNumber,
        sender_id: sqlUser.id,
        sender_name: req.user.full_name,
        sender_role: req.user.role_name,
        company_id: companyId,
        subject,
        category,
        priority,
        status: 'Open',
        created_at: new Date()
      }
    });
  } catch (error) {
    console.error('[Support] createTicket error:', error);
    return res.status(500).json({ success: false, message: 'Failed to raise support ticket.' });
  }
};

/**
 * POST /api/support/reply/:id
 * Payload: { message }
 */
const replyTicket = async (req, res) => {
  const ticketId = req.params.id;
  const { message } = req.body;
  
  if (!message) {
    return res.status(400).json({ success: false, message: 'Message is required.' });
  }
  
  try {
    const sqlUser = await getOrCreateSqlUser(req.user);
    
    const [ticketRows] = await db.query('SELECT status FROM tickets WHERE id = ?', [ticketId]);
    if (!ticketRows || ticketRows.length === 0) {
      return res.status(404).json({ success: false, message: 'Ticket not found.' });
    }
    
    if (ticketRows[0].status === 'Closed') {
      return res.status(400).json({ success: false, message: 'This ticket has been closed.' });
    }
    
    let senderType = 'employee';
    const role = (req.user.role_name || '').toLowerCase();
    if (role === 'admin' || role === 'manager') {
      senderType = 'admin';
    } else if (role === 'customer' || role === 'guest') {
      senderType = 'client';
    }
    
    await db.query(
      `INSERT INTO ticket_messages (ticket_id, sender_id, sender_type, message, created_at)
       VALUES (?, ?, ?, ?, NOW())`,
      [ticketId, sqlUser.id, senderType, message]
    );
    
    await db.query(
      'UPDATE tickets SET updated_at = NOW() WHERE id = ?',
      [ticketId]
    );
    
    return res.json({ success: true });
  } catch (error) {
    console.error('[Support] replyTicket error:', error);
    return res.status(500).json({ success: false, message: 'Failed to send reply.' });
  }
};

/**
 * PUT /api/support/ticket/:id/status
 * Payload: { status }
 */
const updateTicketStatus = async (req, res) => {
  const ticketId = req.params.id;
  const { status } = req.body;
  
  const allowedStatuses = ['Open', 'In Progress', 'Waiting For Client', 'Resolved', 'Closed'];
  if (!status || !allowedStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: `Invalid status. Must be one of: ${allowedStatuses.join(', ')}`
    });
  }
  
  try {
    const [ticketRows] = await db.query('SELECT id FROM tickets WHERE id = ?', [ticketId]);
    if (!ticketRows || ticketRows.length === 0) {
      return res.status(404).json({ success: false, message: 'Ticket not found.' });
    }
    
    await db.query(
      'UPDATE tickets SET status = ?, updated_at = NOW() WHERE id = ?',
      [status, ticketId]
    );
    
    return res.json({ success: true });
  } catch (error) {
    console.error('[Support] updateTicketStatus error:', error);
    return res.status(500).json({ success: false, message: 'Failed to update ticket status.' });
  }
};

module.exports = {
  createPublicTicket,
  syncTicketUpdate,
  getMyTickets,
  getCompanyTickets,
  getTicketDetails,
  createTicket,
  replyTicket,
  updateTicketStatus
};
