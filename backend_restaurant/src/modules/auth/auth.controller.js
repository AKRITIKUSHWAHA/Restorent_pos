const authService = require('./auth.service');

class AuthController {
  async login(req, res) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Email and password are required'
        });
      }

      // 4. & 5. Trim whitespace and convert email to lowercase
      const processedEmail = email.trim().toLowerCase();
      // 4. Trim whitespace from password
      const processedPassword = password.trim();

      // 6. Add proper console logs to debug request data
      console.log(`[Auth API] Attempting login for user: ${processedEmail}`);

      const result = await authService.login(processedEmail, processedPassword);

      res.json({
        success: true,
        message: 'Login successful',
        data: result
      });
    } catch (err) {
      // 6. Add error logging
      console.error(`[Auth API] Login failed for ${req.body.email}:`, err.message);
      res.status(401).json({
        success: false,
        message: err.message
      });
    }
  }

  async register(req, res) {
    try {
      const { full_name, email, password } = req.body;
      if (!full_name || !email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Full name, email, and password are required'
        });
      }

      // Trim whitespace and convert email to lowercase
      const processedEmail = email.trim().toLowerCase();
      const processedPassword = password.trim();
      const processedName = full_name.trim();

      console.log(`[Auth API] Attempting registration for user: ${processedEmail}`);

      const result = await authService.register(processedName, processedEmail, processedPassword);

      res.status(201).json({
        success: true,
        message: 'Account created successfully',
        data: result
      });
    } catch (err) {
      console.error(`[Auth API] Registration failed for ${req.body.email}:`, err.message);
      res.status(400).json({
        success: false,
        message: err.message
      });
    }
  }

  async googleLogin(req, res) {
    try {
      const { token } = req.body;
      if (!token) {
        return res.status(400).json({
          success: false,
          message: 'Token is required'
        });
      }

      const result = await authService.googleLogin(token);

      res.json({
        success: true,
        message: 'Google login successful',
        data: result
      });
    } catch (err) {
      res.status(401).json({
        success: false,
        message: err.message
      });
    }
  }

  async appleLogin(req, res) {
    try {
      const { token, user } = req.body;
      if (!token) {
        return res.status(400).json({
          success: false,
          message: 'Token is required'
        });
      }

      const result = await authService.appleLogin(token, user);

      res.json({
        success: true,
        message: 'Apple login successful',
        data: result
      });
    } catch (err) {
      res.status(401).json({
        success: false,
        message: err.message
      });
    }
  }

  async getMe(req, res) {

    // req.user is set by auth middleware
    res.json({
      success: true,
      message: 'User data fetched successfully',
      data: req.user
    });
  }
}

module.exports = new AuthController();

