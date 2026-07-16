const settingsService = require('./settings.service');
const path = require('path');
const fs = require('fs');

class SettingsController {
  async getSettings(req, res) {
    try {
      const data = await settingsService.getSettings();
      res.json({
        success: true,
        message: 'Settings fetched successfully',
        data
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: err.message
      });
    }
  }

  async getPublicSettings(req, res) {
    try {
      const data = await settingsService.getSettings();
      // Only return safe public settings
      const publicData = {
        restaurantName: data.businessName || 'Sweet Restaurant',
        logoUrl: data.logoUrl || null,
        primaryColor: data.primaryColor || '#f59e0b',
        currency: data.currency || '₹',
        address: data.address || ''
      };
      res.json({
        success: true,
        data: publicData
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: err.message
      });
    }
  }

  async updateSettings(req, res) {
    try {
      await settingsService.updateSettings(req.body);
      res.json({
        success: true,
        message: 'Settings updated successfully'
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: err.message
      });
    }
  }

  async uploadLogo(req, res) {
    try {
      if (!req.file) {
        return res.status(400).json({ success: false, message: 'No file uploaded' });
      }

      // Delete old logo file from disk before saving new one
      try {
        const currentSettings = await settingsService.getSettings();
        if (currentSettings.logoUrl && currentSettings.logoUrl.startsWith('/uploads/')) {
          const oldFilePath = path.join(__dirname, '../../..', currentSettings.logoUrl);
          if (fs.existsSync(oldFilePath)) {
            fs.unlinkSync(oldFilePath);
            console.log('Old logo deleted:', oldFilePath);
          }
        }
      } catch (deleteErr) {
        console.warn('Could not delete old logo file:', deleteErr.message);
      }

      const logoUrl = `/uploads/settings/${req.file.filename}`;
      // Save new logo URL to database
      await settingsService.updateSettings({ logoUrl });

      res.json({
        success: true,
        message: 'Logo uploaded successfully',
        logoUrl
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: err.message
      });
    }
  }
}

module.exports = new SettingsController();
