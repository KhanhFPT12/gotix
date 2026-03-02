const User = require('../models/User');
const { generateToken: generateJwtToken } = require('../utils/jwt');
const { generateOTP, generateToken: generateRandomToken } = require('../utils/otp');
const sendEmail = require('../utils/email');
const bcrypt = require('bcryptjs');

const register = async (req, res) => {
  try {
    const { email, password, firstName, lastName, phone } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists'
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
      email,
      password: hashedPassword,
      firstName,
      lastName,
      phone
    });

    // Generate token
    const token = generateJwtToken({ id: user._id });

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        _id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
        token
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }

    // Find user
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Generate token
    const token = generateJwtToken({ id: user._id });

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        _id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
        token
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getMe = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: {
        _id: req.user._id,
        email: req.user.email,
        firstName: req.user.firstName,
        lastName: req.user.lastName,
        phone: req.user.phone
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Forgot Password - Send OTP
const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'No user found with this email address'
      });
    }

    // Generate OTP and set expiration (10 minutes)
    const otp = generateOTP();
    const otpExpires = Date.now() + 10 * 60 * 1000; // 10 minutes

    // Update user with OTP and expiration
    user.passwordResetToken = otp;
    user.passwordResetExpires = otpExpires;
    await user.save();
    
    console.log('✅ OTP generated and saved:', { email: user.email, otp, expires: new Date(otpExpires) });

    // Send OTP via email
    try {
      await sendEmail({
        email: user.email,
        subject: 'Password Reset OTP - GoTix',
        html: `
          <h2>Password Reset Request</h2>
          <p>You have requested to reset your password.</p>
          <p>Your OTP code is: <strong>${otp}</strong></p>
          <p>This OTP is valid for 10 minutes.</p>
          <p>If you did not request this, please ignore this email.</p>
        `
      });

      res.status(200).json({
        success: true,
        message: 'OTP sent to your email address',
        data: {
          email: user.email
        }
      });
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
      
      // In development, log the OTP to console for testing purposes
      if (process.env.NODE_ENV === 'development') {
        console.log(`Development mode: OTP for ${user.email} is: ${otp}`);
        
        // Still return success in development so the flow continues
        res.status(200).json({
          success: true,
          message: 'OTP generated successfully (in development mode, check console)',
          data: {
            email: user.email
          }
        });
      } else {
        // If email fails in production, clear the reset token
        user.passwordResetToken = undefined;
        user.passwordResetExpires = undefined;
        await user.save();

        return res.status(500).json({
          success: false,
          message: 'Email could not be sent. Please try again later.'
        });
      }
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Verify OTP
const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    // Validate input
    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: 'Email and OTP are required'
      });
    }

    console.log('🔍 Verifying OTP:', { email, otp: otp.trim(), currentTime: new Date() });
    
    // First, find user by email to check what's stored
    const userCheck = await User.findOne({ email });
    if (userCheck) {
      console.log('📝 User OTP data:', { 
        storedOTP: userCheck.passwordResetToken, 
        expires: userCheck.passwordResetExpires,
        isExpired: userCheck.passwordResetExpires ? userCheck.passwordResetExpires < Date.now() : 'no expiration set'
      });
    }

    // Find user by email and check if OTP matches
    const user = await User.findOne({
      email,
      passwordResetToken: otp.trim(),
      passwordResetExpires: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired OTP'
      });
    }

    res.status(200).json({
      success: true,
      message: 'OTP verified successfully',
      data: {
        email: user.email
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Reset Password
const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    // Validate input
    if (!email || !otp || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Email, OTP, and new password are required'
      });
    }

    // Find user by email and check if OTP matches
    const user = await User.findOne({
      email,
      passwordResetToken: otp.trim(),
      passwordResetExpires: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired OTP'
      });
    }

    // Validate new password
    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long'
      });
    }

    // Hash new password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // Update user password and clear reset token
    user.password = hashedPassword;
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Password reset successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  register,
  login,
  getMe,
  forgotPassword,
  verifyOTP,
  resetPassword
};