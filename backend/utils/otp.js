const crypto = require('crypto');

function generateOTP() {
  return crypto.randomInt(100000, 999999).toString(); // 6-digit OTP
}

function generateToken() {
  return crypto.randomBytes(32).toString('hex');
}

module.exports = {
  generateOTP,
  generateToken
};