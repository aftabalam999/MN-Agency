const Contact = require('../models/Contact');
const asyncHandler = require('../middleware/asyncHandler');

// @desc    Get all contact messages
// @route   GET /api/contacts
// @access  Private (Admin)
exports.getContacts = asyncHandler(async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });
  res.status(200).json(contacts);
});

// @desc    Create new contact message
// @route   POST /api/contacts
// @access  Public
exports.createContact = asyncHandler(async (req, res) => {
  const contact = await Contact.create(req.body);
  res.status(201).json(contact);
});

// @desc    Update a contact message (e.g. mark as resolved)
// @route   PUT /api/contacts/:id
// @access  Private (Admin)
exports.updateContact = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const contact = await Contact.findByIdAndUpdate(req.params.id, { status }, { new: true, runValidators: true });
  if (!contact) {
    res.status(404);
    throw new Error('Message not found');
  }
  res.status(200).json(contact);
});

// @desc    Delete a contact message
// @route   DELETE /api/contacts/:id
// @access  Private (Admin)
exports.deleteContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findByIdAndDelete(req.params.id);
  if (!contact) {
    res.status(404);
    throw new Error('Message not found');
  }
  res.status(200).json({ message: 'Message removed' });
});
