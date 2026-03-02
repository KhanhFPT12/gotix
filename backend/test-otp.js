const mongoose = require('mongoose');
require('dotenv').config();

// Connect to database
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB error:', err));

const User = require('./models/User');

async function testOTPFlow() {
  try {
    console.log('\n📋 ALL USERS IN DATABASE:');
    const allUsers = await User.find({});
    
    if (allUsers.length === 0) {
      console.log('❌ No users found in database. Please register a user first.');
    } else {
      allUsers.forEach((u, index) => {
        console.log(`\n${index + 1}. Email: ${u.email}`);
        console.log(`   Name: ${u.firstName} ${u.lastName}`);
        console.log(`   Has OTP: ${u.passwordResetToken ? '✅ Yes' : '❌ No'}`);
        if (u.passwordResetToken) {
          console.log(`   OTP: ${u.passwordResetToken}`);
          console.log(`   Expires: ${u.passwordResetExpires}`);
          console.log(`   Is Expired: ${u.passwordResetExpires < Date.now() ? '❌ Yes' : '✅ No'}`);
        }
      });
    }
    
    console.log('\n📋 USERS WITH ACTIVE OTP:');
    const usersWithOTP = await User.find({ 
      passwordResetToken: { $exists: true, $ne: null },
      passwordResetExpires: { $gt: Date.now() }
    });
    
    if (usersWithOTP.length === 0) {
      console.log('❌ No users with active OTP');
    } else {
      usersWithOTP.forEach(u => {
        console.log(`\n✅ ${u.email}`);
        console.log(`   OTP: ${u.passwordResetToken}`);
        console.log(`   Expires in: ${Math.round((u.passwordResetExpires - Date.now()) / 1000 / 60)} minutes`);
      });
    }
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
}

testOTPFlow();
