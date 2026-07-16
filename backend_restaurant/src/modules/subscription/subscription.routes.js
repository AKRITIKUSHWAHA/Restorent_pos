const express = require('express');
const router = express.Router();
const subscriptionController = require('./subscription.controller');

router.post('/create-order', subscriptionController.createOrder);
router.post('/verify-register', subscriptionController.verifyAndRegister);

module.exports = router;
