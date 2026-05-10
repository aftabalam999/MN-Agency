const express = require('express');
const router = express.Router();

router.use('/auth', require('./authRoutes'));
router.use('/hosts', require('./hostRoutes'));
router.use('/services', require('./serviceRoutes'));
router.use('/recharge-plans', require('./rechargePlanRoutes'));
router.use('/meetups', require('./meetupRoutes'));
router.use('/contacts', require('./contactRoutes'));
router.use('/upload', require('./uploadRoutes'));
router.use('/settings', require('./settingRoutes'));
router.use('/pages', require('./pageRoutes'));

module.exports = router;
