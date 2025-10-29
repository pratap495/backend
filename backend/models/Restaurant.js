const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    address: {
      type: String,
    },
     currency: {
      type: String,
      enum: ['USD', 'INR', 'EUR', 'GBP', 'AED', 'SAR'], // Add more if needed
      default: 'INR',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    subscriptionExpiresAt: {
      type: Date,
    },
    razorpayKeyId: {
      type: String,
    },
    razorpayKeySecret: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Restaurant', restaurantSchema);