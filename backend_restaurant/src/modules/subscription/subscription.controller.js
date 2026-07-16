const Razorpay = require('razorpay');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../auth/User');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_dummy',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'dummy_secret',
});

const PLAN_PRICES = {
  'starter': 0, // Free Trial
  'premium': 9,
  'premium-team': 19,
  'enterprise': 29
};

class SubscriptionController {
  
  async createOrder(req, res) {
    try {
      const { planId } = req.body;
      
      if (!planId || PLAN_PRICES[planId] === undefined) {
        return res.status(400).json({ success: false, message: 'Invalid plan selected' });
      }

      const amount = PLAN_PRICES[planId];
      
      // If it's a free plan, no need for razorpay order
      if (amount === 0) {
        return res.json({ success: true, isFree: true });
      }

      const options = {
        amount: amount * 100, // Razorpay uses smallest currency unit (e.g. paise/cents)
        currency: 'USD',
        receipt: `receipt_order_${Date.now()}`
      };

      const order = await razorpay.orders.create(options);
      
      res.json({
        success: true,
        isFree: false,
        order,
        key: process.env.RAZORPAY_KEY_ID
      });
    } catch (error) {
      console.error('[Subscription API] Create Order Error:', error);
      res.status(500).json({ success: false, message: 'Failed to create payment order' });
    }
  }

  async verifyAndRegister(req, res) {
    try {
      const { 
        razorpay_order_id, 
        razorpay_payment_id, 
        razorpay_signature,
        planId,
        fullName,
        email,
        phone,
        company,
        software
      } = req.body;

      if (!fullName || !email || !planId) {
        return res.status(400).json({ success: false, message: 'Missing required user details' });
      }

      const amount = PLAN_PRICES[planId];

      // 1. Verify Payment for Paid Plans
      if (amount > 0) {
        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
          return res.status(400).json({ success: false, message: 'Missing payment details' });
        }

        const body = razorpay_order_id + "|" + razorpay_payment_id;
        const expectedSignature = crypto
          .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || 'dummy_secret')
          .update(body.toString())
          .digest("hex");

        if (expectedSignature !== razorpay_signature) {
          return res.status(400).json({ success: false, message: 'Invalid payment signature' });
        }
      }

      // 2. Check if user exists
      const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
      if (existingUser) {
        return res.status(400).json({ success: false, message: 'User with this email already exists' });
      }

      // 3. Generate Password
      const rawPassword = crypto.randomBytes(4).toString('hex'); // 8 char random hex
      const hashedPassword = await bcrypt.hash(rawPassword, 10);

      // 4. Calculate Expiry
      const now = new Date();
      let trialEndsAt = null;
      let expiresAt = null;
      let status = 'active';

      if (amount === 0) {
        // 10-day trial
        trialEndsAt = new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000);
        status = 'trialing';
      } else {
        // 30-day paid subscription
        expiresAt = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
      }

      // 5. Create User
      const user = new User({
        full_name: fullName.trim(),
        email: email.toLowerCase().trim(),
        password: hashedPassword,
        phone: phone?.trim(),
        company: company?.trim(),
        software: software || 'Kiaan POS',
        subscription: {
          planId,
          status,
          trialEndsAt,
          expiresAt,
          paymentId: razorpay_payment_id || null
        }
      });

      await user.save();

      // 6. Generate Token
      const token = jwt.sign(
        { id: user._id, email: user.email, role: user.role_name },
        process.env.JWT_SECRET || 'your_super_secret_jwt_key_123',
        { expiresIn: process.env.JWT_EXPIRE || '24h' }
      );

      const userObj = user.toObject();
      delete userObj.password;
      userObj.id = userObj._id;

      // Note: In production, send this password via Email.
      // For this implementation, we return it so the frontend can display the success screen.
      res.status(201).json({
        success: true,
        message: 'Account created successfully',
        data: {
          user: userObj,
          token,
          generatedPassword: rawPassword 
        }
      });

    } catch (error) {
      console.error('[Subscription API] Verify & Register Error:', error);
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = new SubscriptionController();
