const express = require('express');
const router = express.Router();
const settingsController = require('./settings.controller');
const { authenticate, authorize } = require('../../middleware/auth.middleware');
const upload = require('../../middleware/upload.middleware');

// Public route for logo and restaurant name
router.get('/public', settingsController.getPublicSettings);

// Only Admins can manage global settings
router.get('/', authenticate, settingsController.getSettings);
router.patch('/', authenticate, authorize('admin'), settingsController.updateSettings);
router.post('/upload-logo', authenticate, authorize('admin'), upload.single('logo'), settingsController.uploadLogo);

module.exports = router;
