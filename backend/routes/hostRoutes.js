const express = require('express');
const router = express.Router();
const { getHosts, createHost, updateHost, deleteHost } = require('../controllers/hostController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(getHosts)
  .post(protect, createHost);

router.route('/:id')
  .put(protect, updateHost)
  .delete(protect, deleteHost);

module.exports = router;
