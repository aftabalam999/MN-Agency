const express = require('express');
const router = express.Router();
const { getRechargePlans, getRechargePlan, createRechargePlan, updateRechargePlan, deleteRechargePlan } = require('../controllers/rechargePlanController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(getRechargePlans)
  .post(protect, createRechargePlan);

router.route('/:id')
  .get(getRechargePlan)
  .put(protect, updateRechargePlan)
  .delete(protect, deleteRechargePlan);

module.exports = router;
