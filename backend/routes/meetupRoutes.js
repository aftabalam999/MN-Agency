const express = require('express');
const router = express.Router();
const { getMeetups, getMeetup, createMeetup, updateMeetup, deleteMeetup } = require('../controllers/meetupController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(getMeetups)
  .post(protect, createMeetup);

router.route('/:id')
  .get(getMeetup)
  .put(protect, updateMeetup)
  .delete(protect, deleteMeetup);

module.exports = router;
