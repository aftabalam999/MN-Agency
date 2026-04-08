const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a blog title'],
    trim: true,
  },
  image: {
    type: String,
    required: [true, 'Please add a blog image'],
  },
  description: {
    type: String,
    required: [true, 'Please add a blog description'],
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Blog', blogSchema);
