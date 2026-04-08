const mongoose = require('mongoose');

const hostSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name'],
    trim: true,
  },
  image: {
    type: String,
    required: [true, 'Please add an image'],
  },
  category: {
    type: String,
    required: [true, 'Please specify a category'],
    trim: true,
  },
  price: {
    type: Number,
    required: [true, 'Please add a price'],
    min: [0, 'Price must be a positive number'],
  },
  status: {
    type: String,
    enum: ['available', 'busy', 'live'],
    default: 'available',
  },
  isActive: {
    type: Boolean,
    default: true,
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Host', hostSchema);
