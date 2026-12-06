/**
 * Script to reset admin password and clear any lockouts
 * Usage: node scripts/reset-admin.js <email> <new-password>
 */

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');

dotenv.config();

const resetAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/earthy-roots-market', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    const email = process.argv[2];
    const newPassword = process.argv[3];

    if (!email || !newPassword) {
      console.error('❌ Error: Email and new password are required');
      console.log('\nUsage: node scripts/reset-admin.js <email> <new-password>');
      console.log('Example: node scripts/reset-admin.js admin@earthyroots.com Admin123!');
      process.exit(1);
    }

    const user = await User.findOne({ email });
    if (!user) {
      console.error(`❌ User with email ${email} not found`);
      process.exit(1);
    }

    // Update password (will be hashed by pre-save hook)
    user.password = newPassword;
    user.role = 'superadmin'; // Ensure admin role
    await user.save();

    console.log(`✅ Admin password reset successfully`);
    console.log(`\n📝 Updated credentials:`);
    console.log(`   Email: ${email}`);
    console.log(`   Password: ${newPassword}`);
    console.log(`   Role: ${user.role}`);
    console.log(`\n⚠️  Note: Account lockout will clear on next server restart or after 30 minutes`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error resetting admin:', error.message);
    process.exit(1);
  }
};

resetAdmin();

