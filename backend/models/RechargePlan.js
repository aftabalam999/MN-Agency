const mongoose = require('mongoose');

const planSchema = new mongoose.Schema({
  price: {
    type: Number,
    required: [true, 'Please specify a price for the plan'],
    min: [0, 'Price cannot be negative']
  },
  coins: {
    type: Number,
    required: [true, 'Please specify the number of coins'],
    min: [1, 'Must provide at least 1 coin']
  }
}, { _id: false });

const rechargePlanSchema = new mongoose.Schema({
  appName: {
    type: String,
    required: [true, 'Please add the app name'],
    trim: true,
  },
  plans: [planSchema]
}, {
  timestamps: true
});

module.exports = mongoose.model('RechargePlan', rechargePlanSchema);
