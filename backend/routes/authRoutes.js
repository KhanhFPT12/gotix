const express = require('express');
const { register, login, getMe, forgotPassword, verifyOTP, resetPassword } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// GET route for testing and better error messages
router.get('/register', (req, res) => {
  res.status(405).json({
    success: false,
    message: 'Method not allowed. Use POST /api/v1/auth/register for user registration.',
    allowedMethods: ['POST']
  });
});

router.post('/register', register);

// GET route for testing and better error messages
router.get('/login', (req, res) => {
  res.status(405).json({
    success: false,
    message: 'Method not allowed. Use POST /api/v1/auth/login for user login.',
    allowedMethods: ['POST']
  });
});

router.post('/login', login);

// Forgot password routes
router.post('/forgot-password', forgotPassword);
router.post('/verify-otp', verifyOTP);
router.post('/reset-password', resetPassword);

router.get('/me', protect, getMe);

module.exports = router;