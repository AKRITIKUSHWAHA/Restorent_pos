const jwt = require('jsonwebtoken');
const User = require('../modules/auth/User');

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Authorization token required'
      });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_super_secret_jwt_key_123');

    // Query from MongoDB User model
    const user = await User.findById(decoded.id);

    if (!user || user.status !== 'active') {
      return res.status(401).json({
        success: false,
        message: 'Invalid token or inactive user'
      });
    }

    // Convert to plain object and remove password
    const userObj = user.toObject();
    delete userObj.password;
    userObj.id = userObj._id; // Add 'id' to maintain compatibility

    req.user = userObj;
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized: ' + err.message
    });
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const userRole = (req.user.role_name || '').toLowerCase().trim();
    const authorizedRoles = roles.flat().map(r => String(r).toLowerCase().trim());
    
    // Always allow admin role for any staff-level resource
    const isSystemAdmin = userRole === 'admin' || req.user.email === 'admin@gilahouse.com';
    
    if (authorizedRoles.includes(userRole) || isSystemAdmin) {
      return next();
    }

    return res.status(403).json({
      success: false,
      message: `Forbidden: You do not have access to this resource (Role: ${userRole})`
    });
  };
};

module.exports = {
  authenticate,
  authorize
};
