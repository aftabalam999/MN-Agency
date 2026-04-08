const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a service name'],
    trim: true,
  },
  logo: {
    type: String,
    required: [true, 'Please add a logo'],
  },
  agencyId: {
    type: String,
    required: [true, 'Please add an agency ID'],
  },
  coinSellerId: {
    type: String,
    required: [true, 'Please add a coin seller ID'],
  },
  joinLink: {
    type: String,
    required: [true, 'Please add a join link'],
    match: [
      /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i,
      'Please enter a valid URL'
    ]
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Service', serviceSchema);
