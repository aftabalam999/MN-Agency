const Meetup = require('../models/Meetup');
const asyncHandler = require('../middleware/asyncHandler');

// @desc    Get all meetups
// @route   GET /api/meetups
// @access  Public
exports.getMeetups = asyncHandler(async (req, res) => {
  const meetups = await Meetup.find();
  res.status(200).json(meetups);
});

// @desc    Get single meetup
// @route   GET /api/meetups/:id
// @access  Public
exports.getMeetup = asyncHandler(async (req, res) => {
  const meetup = await Meetup.findById(req.params.id);
  if (!meetup) {
    res.status(404);
    throw new Error('Meetup not found');
  }
  res.status(200).json(meetup);
});

// @desc    Create new meetup
// @route   POST /api/meetups
// @access  Private (Admin)
exports.createMeetup = asyncHandler(async (req, res) => {
  const meetup = await Meetup.create(req.body);
  res.status(201).json(meetup);
});

// @desc    Update meetup
// @route   PUT /api/meetups/:id
// @access  Private (Admin)
exports.updateMeetup = asyncHandler(async (req, res) => {
  let meetup = await Meetup.findById(req.params.id);

  if (!meetup) {
    res.status(404);
    throw new Error('Meetup not found');
  }

  // Update fields explicitly
  if (!req.body.section) {
    res.status(400);
    throw new Error('Please provide a section for the meetup');
  }

  meetup.title = req.body.title || meetup.title;
  meetup.image = req.body.image || meetup.image;
  meetup.description = req.body.description || meetup.description;
  meetup.date = req.body.date || meetup.date;
  meetup.section = req.body.section; // This is now guaranteed by the check above

  const updatedMeetup = await meetup.save();
  res.status(200).json(updatedMeetup);
});

// @desc    Delete meetup
// @route   DELETE /api/meetups/:id
// @access  Private (Admin)
exports.deleteMeetup = asyncHandler(async (req, res) => {
  const meetup = await Meetup.findByIdAndDelete(req.params.id);
  if (!meetup) {
    res.status(404);
    throw new Error('Meetup not found');
  }
  res.status(200).json({ message: 'Meetup removed successfully' });
});
