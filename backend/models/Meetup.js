const mongoose = require('mongoose');

const meetupSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a meetup title'],
    trim: true,
  },
  image: {
    type: String,
    required: [true, 'Please add a meetup image'],
  },
  description: {
    type: String,
    required: [true, 'Please add a meetup description'],
  },
  date: {
    type: String,
    required: [true, 'Please add a meetup date'],
  },
  section: {
    type: String,
    required: [true, 'Please assign a section to this meetup'],
    trim: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Meetup', meetupSchema);
