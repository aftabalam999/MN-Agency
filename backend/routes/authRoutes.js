const express = require('express');
const router = express.Router();
const { loginAdmin, registerAdmin, googleLogin } = require('../controllers/authController');

router.post('/login', loginAdmin);
router.post('/register', registerAdmin);
router.post('/google', googleLogin);

module.exports = router;
