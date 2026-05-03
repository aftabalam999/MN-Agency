const express = require('express');
const router = express.Router();
const { getPages, getPageBySlug, createPage, updatePage, deletePage } = require('../controllers/pageController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(getPages).post(protect, createPage);
router.route('/:id').put(protect, updatePage).delete(protect, deletePage);
router.route('/slug/:slug').get(getPageBySlug);

module.exports = router;
