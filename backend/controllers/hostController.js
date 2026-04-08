const Host = require('../models/Host');
const asyncHandler = require('../middleware/asyncHandler');

// @desc    Get all hosts
// @route   GET /api/hosts
// @access  Public
exports.getHosts = asyncHandler(async (req, res) => {
  const hosts = await Host.find();
  res.status(200).json(hosts);
});

// @desc    Create new host
// @route   POST /api/hosts
// @access  Private (Admin)
exports.createHost = asyncHandler(async (req, res) => {
  const host = await Host.create(req.body);
  res.status(201).json(host);
});

// @desc    Update host
// @route   PUT /api/hosts/:id
// @access  Private (Admin)
exports.updateHost = asyncHandler(async (req, res) => {
  const host = await Host.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!host) {
    res.status(404);
    throw new Error('Host not found');
  }

  res.status(200).json(host);
});

// @desc    Delete host
// @route   DELETE /api/hosts/:id
// @access  Private (Admin)
exports.deleteHost = asyncHandler(async (req, res) => {
  const host = await Host.findByIdAndDelete(req.params.id);

  if (!host) {
    res.status(404);
    throw new Error('Host not found');
  }

  res.status(200).json({ message: 'Host removed successfully' });
});
