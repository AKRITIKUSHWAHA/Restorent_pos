const express = require('express');
const router = express.Router();
const {
  createPublicTicket,
  getMyTickets,
  getCompanyTickets,
  getTicketDetails,
  createTicket,
  replyTicket,
  updateTicketStatus
} = require('./support.controller');
const { authenticate } = require('../../middleware/auth.middleware');

// Public — no auth required
// POST /api/support/public-ticket
router.post('/public-ticket', createPublicTicket);

// Authenticated Support Ticket Endpoints
router.get('/my-tickets', authenticate, getMyTickets);
router.get('/company-tickets', authenticate, getCompanyTickets);
router.get('/ticket/:id', authenticate, getTicketDetails);
router.post('/create-ticket', authenticate, createTicket);
router.post('/reply/:id', authenticate, replyTicket);
router.put('/ticket/:id/status', authenticate, updateTicketStatus);

module.exports = router;
