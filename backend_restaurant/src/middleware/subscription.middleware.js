const db = require('../../database/db');

/**
 * Subscription Expiry Middleware
 *
 * Checks if the company's 10-day free trial has expired.
 * If expired and no active paid subscription → returns 403 TRIAL_EXPIRED.
 *
 * Bypassed routes: /auth/*, /payment/*, /internal/*, /support/public-ticket, /settings, /health
 */
const subscriptionCheck = async (req, res, next) => {
  try {
    // Bypass for public/payment/internal routes
    const bypassPrefixes = [
      '/api/auth/',
      '/api/payment/',
      '/api/internal/',
      '/api/support/public-ticket',
      '/api/settings',
      '/health',
    ];

    const isPublic = bypassPrefixes.some((prefix) => req.path.startsWith(prefix) || req.originalUrl.startsWith(prefix));
    if (isPublic) return next();

    // Require auth (user must be attached by auth middleware before this)
    const user = req.user;
    if (!user || !user.company_id) return next();

    // Fetch company registration date
    const [companies] = await db.query(
      'SELECT created_at, status FROM companies WHERE id = ?',
      [user.company_id]
    );

    if (!companies || companies.length === 0) return next();

    const company = companies[0];

    // If company is explicitly suspended, block immediately
    if (company.status === 'suspended' || company.status === 'inactive') {
      return res.status(403).json({
        success: false,
        code: 'ACCOUNT_SUSPENDED',
        message: 'Your account has been suspended. Please contact support.',
      });
    }

    const createdAt = new Date(company.created_at);
    const daysSinceRegistration = Math.floor((Date.now() - createdAt.getTime()) / (1000 * 60 * 60 * 24));

    // Still within free trial — allow
    if (daysSinceRegistration <= 10) return next();

    // Trial expired — check for active paid subscription
    const [subscriptions] = await db.query(
      `SELECT id FROM subscriptions
       WHERE company_id = ? AND payment_status = 'paid' AND end_date >= CURDATE()
       LIMIT 1`,
      [user.company_id]
    );

    if (subscriptions && subscriptions.length > 0) {
      return next(); // Active subscription found — allow
    }

    // No active subscription — block
    return res.status(403).json({
      success: false,
      code: 'TRIAL_EXPIRED',
      message: 'Your 10-day trial has expired. Please purchase a subscription plan.',
    });
  } catch (error) {
    console.error('[SubscriptionCheck] error:', error);
    // On error, don't block the user — fail open
    return next();
  }
};

module.exports = subscriptionCheck;
