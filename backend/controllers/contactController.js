const Contact = require('../models/Contact');
const asyncHandler = require('../middleware/asyncHandler');

// @desc    Get all contact messages
// @route   GET /api/contacts
// @access  Private (Admin)
exports.getContacts = asyncHandler(async (req, res) => {
  const contacts = await Contact.find();
  res.status(200).json(contacts);
});

// @desc    Create new contact message
// @route   POST /api/contacts
// @access  Public
exports.createContact = asyncHandler(async (req, res) => {
  const contact = await Contact.create(req.body);
  res.status(201).json(contact);
});
