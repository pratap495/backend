const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    description: {
      type: String,
    },
    image: {
      type: String, // Path to the image file
    },
    currency: {
      type: String,
      enum: ['USD', 'INR', 'EUR', 'GBP', 'AED', 'SAR'],
      default: 'INR',
    },
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Category',
    },
    restaurantId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Restaurant',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Item', itemSchema);