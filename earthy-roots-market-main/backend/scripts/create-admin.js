/**
 * Script to create a superadmin user
 * Usage: node scripts/create-admin.js <email> <password> <name>
 * Example: node scripts/create-admin.js admin@example.com password123 "Admin User"
 */

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');

// Load environment variables
dotenv.config();

const createAdmin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/earthy-roots-market', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Get arguments
    const email = process.argv[2];
    const password = process.argv[3];
    const name = process.argv[4] || 'Super Admin';

    if (!email || !password) {
      console.error('❌ Error: Email and password are required');
      console.log('\nUsage: node scripts/create-admin.js <email> <password> [name]');
      console.log('Example: node scripts/create-admin.js admin@example.com password123 "Admin User"');
      process.exit(1);
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      // Update to superadmin
      existingUser.role = 'superadmin';
      existingUser.password = password; // Will be hashed by pre-save hook
      await existingUser.save();
      console.log(`✅ Updated user ${email} to superadmin`);
    } else {
      // Create new superadmin
      const admin = new User({
        name,
        email,
        password,
        role: 'superadmin'
      });
      await admin.save();
      console.log(`✅ Created superadmin user: ${email}`);
    }

    console.log('\n📝 Admin credentials:');
    console.log(`   Email: ${email}`);
    console.log(`   Password: ${password}`);
    console.log(`   Role: superadmin`);
    console.log('\n⚠️  Please change the password after first login!');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin:', error.message);
    process.exit(1);
  }
};

createAdmin();

