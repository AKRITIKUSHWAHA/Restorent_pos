const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    full_name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    role_name: {
      type: String,
      default: 'customer',
    },
    company: {
      type: String,
      default: null,
    },
    phone: {
      type: String,
      default: null,
    },
    software: {
      type: String,
      default: 'Kiaan POS',
    },
    subscription: {
      planId: { type: String, default: 'free' },
      status: { type: String, default: 'inactive' },
      trialEndsAt: { type: Date, default: null },
      expiresAt: { type: Date, default: null },
      paymentId: { type: String, default: null },
    },
    avatar: {
      type: String,
      default: null,
    },
    status: {
      type: String,
      default: 'active',
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model('User', userSchema);

module.exports = User;
