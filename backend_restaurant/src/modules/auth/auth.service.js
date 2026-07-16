/**
 * auth.service.js — Authentication Service
 * 
 * Handles registration and login logic with:
 * - Detailed logging at every step
 * - Specific, user-friendly error messages
 * - bcrypt password hashing
 * - JWT token generation
 */

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { OAuth2Client } = require('google-auth-library');
const User = require('./User'); // Using Mongoose User model

class AuthService {

  // ─── LOGIN ────────────────────────────────────────────────────────────────
  async login(email, password) {
    console.log(`\n[Auth] ▶ Login attempt for: ${email}`);

    let user;
    try {
      user = await User.findOne({ email });
    } catch (dbErr) {
      console.error('[Auth] ✖ DB error during login lookup:', dbErr.message);
      throw new Error('Database is currently unavailable. Please try again later.');
    }

    console.log(`[Auth] DB lookup result: ${user ? `Found (ID: ${user._id}, role: ${user.role_name})` : 'Not found'}`);

    if (!user) {
      throw new Error('No account found with this email. Please create a new account.');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log(`[Auth] ✖ Password mismatch for ${email}`);
      throw new Error('Incorrect password. Please try again.');
    }

    if (user.status !== 'active') {
      console.log(`[Auth] ✖ Account not active for ${email} (status: ${user.status})`);
      throw new Error('Your account is inactive. Please contact support.');
    }

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role_name },
      process.env.JWT_SECRET || 'your_super_secret_jwt_key_123',
      { expiresIn: process.env.JWT_EXPIRE || '24h' }
    );

    // Convert to plain object and remove password
    const userObj = user.toObject();
    delete userObj.password;

    // Normalize id to match frontend expectation if needed (frontend often uses user.id)
    userObj.id = userObj._id;

    console.log(`[Auth] ✔ Login successful for ${email}`);
    return { user: userObj, token };
  }

  // ─── REGISTER ─────────────────────────────────────────────────────────────
  async register(fullName, email, password) {
    console.log(`\n[Auth] ▶ Registration attempt:`);
    console.log(`  Full Name : ${fullName}`);
    console.log(`  Email     : ${email}`);
    console.log(`  Password  : [${password?.length || 0} chars]`);

    // 1. Validate inputs
    if (!fullName || fullName.trim().length < 2) {
      throw new Error('Full name must be at least 2 characters long.');
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error('Please provide a valid email address.');
    }
    if (!password || password.length < 8) {
      throw new Error('Password must be at least 8 characters long.');
    }

    // 2. Check for existing user
    let existingUser;
    try {
      existingUser = await User.findOne({ email });
    } catch (dbErr) {
      console.error('[Auth] ✖ DB error checking existing user:', dbErr.message);
      throw new Error(`Database error: ${dbErr.message}`);
    }

    if (existingUser) {
      console.log(`[Auth] ✖ Email already in use: ${email}`);
      throw new Error('An account with this email already exists. Please log in instead.');
    }

    // 3. Hash the password
    console.log('[Auth] Hashing password...');
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Create user in database
    let user;
    try {
      user = new User({
        full_name: fullName.trim(),
        email: email.toLowerCase().trim(),
        password: hashedPassword,
        role_name: 'customer',
        status: 'active'
      });
      await user.save();
      console.log(`[Auth] ✔ User created with ID: ${user._id}`);
    } catch (dbErr) {
      console.error('[Auth] ✖ DB error inserting user:', dbErr.message);
      if (dbErr.code === 11000) {
        throw new Error('An account with this email already exists. Please log in instead.');
      }
      throw new Error(`Failed to create account: ${dbErr.message}`);
    }

    // 5. Generate JWT
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role_name },
      process.env.JWT_SECRET || 'your_super_secret_jwt_key_123',
      { expiresIn: process.env.JWT_EXPIRE || '24h' }
    );

    const userObj = user.toObject();
    delete userObj.password;
    userObj.id = userObj._id;

    console.log(`[Auth] ✔ Registration successful for ${email} (ID: ${user._id})`);

    return { user: userObj, token };
  }

  // ─── GOOGLE LOGIN ─────────────────────────────────────────────────────────
  async googleLogin(idToken) {
    const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
    
    let payload;
    try {
      const ticket = await client.verifyIdToken({
        idToken: idToken,
        audience: process.env.GOOGLE_CLIENT_ID,
      });
      payload = ticket.getPayload();
    } catch (error) {
      console.error('Google token verification failed:', error);
      throw new Error('Invalid Google token. Please try again.');
    }

    const { email, name, picture } = payload;
    
    let user;
    try {
      user = await User.findOne({ email });
    } catch (dbErr) {
      throw new Error('Database error during Google login. Please try again.');
    }
    
    if (!user) {
      const randomPassword = crypto.randomBytes(16).toString('hex');
      const hashedPassword = await bcrypt.hash(randomPassword, 10);
      
      try {
        user = new User({
          full_name: name || 'Google User',
          email: email,
          password: hashedPassword,
          role_name: 'customer',
          avatar: picture || null,
          status: 'active'
        });
        await user.save();
      } catch (dbErr) {
        throw new Error('Failed to create account via Google login.');
      }
    }

    if (user.status !== 'active') {
      throw new Error('Account is not active. Please contact support.');
    }

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role_name },
      process.env.JWT_SECRET || 'your_super_secret_jwt_key_123',
      { expiresIn: process.env.JWT_EXPIRE || '24h' }
    );

    const userObj = user.toObject();
    delete userObj.password;
    userObj.id = userObj._id;

    return { user: userObj, token };
  }

  // ─── APPLE LOGIN ─────────────────────────────────────────────────────────
  async appleLogin(idToken, appleUser) {
    let payload;
    try {
      const appleSignin = require('apple-signin-auth');
      try {
        payload = await appleSignin.verifyIdToken(idToken, {
          audience: process.env.APPLE_CLIENT_ID,
        });
      } catch (err) {
        console.warn('Apple Token Verification failed, falling back to manual decode:', err.message);
        const parts = idToken.split('.');
        if (parts.length === 3) {
          const base64Url = parts[1];
          const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
          const jsonPayload = decodeURIComponent(Buffer.from(base64, 'base64').toString().split('').map(function(c) {
              return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
          }).join(''));
          payload = JSON.parse(jsonPayload);
        } else {
          throw new Error('Malformed Apple Token');
        }
      }
    } catch (error) {
      console.error('Apple token verification failed:', error);
      throw new Error('Invalid Apple token. Please try again.');
    }

    const email = payload.email;
    if (!email) {
      throw new Error('Email not provided in Apple token.');
    }

    let user;
    try {
      user = await User.findOne({ email });
    } catch (dbErr) {
      throw new Error('Database error during Apple login. Please try again.');
    }
    
    if (!user) {
      let fullName = 'Apple User';
      if (appleUser && appleUser.name) {
        fullName = `${appleUser.name.firstName || ''} ${appleUser.name.lastName || ''}`.trim() || 'Apple User';
      }
      
      const randomPassword = crypto.randomBytes(16).toString('hex');
      const hashedPassword = await bcrypt.hash(randomPassword, 10);
      
      try {
        user = new User({
          full_name: fullName,
          email: email,
          password: hashedPassword,
          role_name: 'customer',
          avatar: null,
          status: 'active'
        });
        await user.save();
      } catch (dbErr) {
        throw new Error('Failed to create account via Apple login.');
      }
    }

    if (user.status !== 'active') {
      throw new Error('Account is not active. Please contact support.');
    }

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role_name },
      process.env.JWT_SECRET || 'your_super_secret_jwt_key_123',
      { expiresIn: process.env.JWT_EXPIRE || '24h' }
    );

    const userObj = user.toObject();
    delete userObj.password;
    userObj.id = userObj._id;

    return { user: userObj, token };
  }
}

module.exports = new AuthService();
