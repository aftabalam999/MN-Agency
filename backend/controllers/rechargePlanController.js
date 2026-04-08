const RechargePlan = require('../models/RechargePlan');
const asyncHandler = require('../middleware/asyncHandler');

// @desc    Get all recharge plans
// @route   GET /api/recharge-plans
// @access  Public
exports.getRechargePlans = asyncHandler(async (req, res) => {
  const plans = await RechargePlan.find();
  res.status(200).json(plans);
});

// @desc    Get single recharge plan
// @route   GET /api/recharge-plans/:id
// @access  Public
exports.getRechargePlan = asyncHandler(async (req, res) => {
  const plan = await RechargePlan.findById(req.params.id);
  if (!plan) {
    res.status(404);
    throw new Error('Recharge plan not found');
  }
  res.status(200).json(plan);
});

// @desc    Create new recharge plan
// @route   POST /api/recharge-plans
// @access  Private (Admin)
exports.createRechargePlan = asyncHandler(async (req, res) => {
  const plan = await RechargePlan.create(req.body);
  res.status(201).json(plan);
});

// @desc    Update recharge plan
// @route   PUT /api/recharge-plans/:id
// @access  Private (Admin)
exports.updateRechargePlan = asyncHandler(async (req, res) => {
  const plan = await RechargePlan.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!plan) {
    res.status(404);
    throw new Error('Recharge plan not found');
  }
  res.status(200).json(plan);
});

// @desc    Delete recharge plan
// @route   DELETE /api/recharge-plans/:id
// @access  Private (Admin)
exports.deleteRechargePlan = asyncHandler(async (req, res) => {
  const plan = await RechargePlan.findByIdAndDelete(req.params.id);
  if (!plan) {
    res.status(404);
    throw new Error('Recharge plan not found');
  }
  res.status(200).json({ message: 'Recharge plan removed successfully' });
});
