const Admin = require('../models/Admin');
const asyncHandler = require('../middleware/asyncHandler');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const { isAllowedAdminEmail, notAllowedMessage } = require('../utils/adminEmails');

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @desc    Auth admin & get token
// @route   POST /api/auth/login
// @access  Public
exports.loginAdmin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!isAllowedAdminEmail(email)) {
    res.status(401);
    throw new Error(notAllowedMessage);
  }

  const admin = await Admin.findOne({ email: String(email).trim() });

  if (admin && (await admin.matchPassword(password))) {
    res.json({
      _id: admin._id,
      name: admin.name,
      email: admin.email,
      token: generateToken(admin._id),
    });
  } else {
    res.status(401);
    throw new Error('Invalid email or password');
  }
});

// @desc    Register new admin (Development / Setup only)
// @route   POST /api/auth/register
// @access  Public
exports.registerAdmin = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!isAllowedAdminEmail(email)) {
    res.status(400);
    throw new Error(notAllowedMessage);
  }

  const adminExists = await Admin.findOne({ email });
  if (adminExists) {
    res.status(400);
    throw new Error('Admin already exists in the system');
  }

  const admin = await Admin.create({ name, email, password });

  if (admin) {
    res.status(201).json({
      _id: admin._id,
      name: admin.name,
      email: admin.email,
      token: generateToken(admin._id),
    });
  } else {
    res.status(400);
    throw new Error('Failed to create admin profile');
  }
});

// @desc    Auth admin with Google
// @route   POST /api/auth/google
// @access  Public
exports.googleLogin = asyncHandler(async (req, res) => {
  const { token } = req.body;

  try {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    
    const payload = ticket.getPayload();
    const { email, name, email_verified: verified } = payload;

    if (!verified || !isAllowedAdminEmail(email)) {
      res.status(401);
      throw new Error(notAllowedMessage);
    }

    let admin = await Admin.findOne({ email });

    if (!admin) {
      // Auto-register for Google Login with valid domain
      admin = await Admin.create({ 
        name, 
        email, 
        password: Math.random().toString(36).slice(-8) + Math.random().toString(36).slice(-8)
      });
    }

    res.json({
      _id: admin._id,
      name: admin.name,
      email: admin.email,
      token: generateToken(admin._id),
    });
  } catch (error) {
    console.error("Google Login Error:", error);
    res.status(401);
    throw new Error(error.message || 'Google Login processing failed');
  }
});
