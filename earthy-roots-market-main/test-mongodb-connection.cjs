const mongoose = require('mongoose');
require('dotenv').config();

async function testMongoConnection() {
  console.log('🧪 Testing MongoDB Connection...\n');
  
  const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/earthy-roots-market';
  console.log('📍 Connecting to:', mongoUri);
  
  try {
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('✅ MongoDB connection successful!');
    console.log('📊 Database name:', mongoose.connection.name);
    console.log('🌐 Host:', mongoose.connection.host);
    console.log('🔌 Port:', mongoose.connection.port);
    console.log('📈 Ready state:', mongoose.connection.readyState === 1 ? 'Connected' : 'Not Connected');
    
    // Test creating a simple document
    const testSchema = new mongoose.Schema({ test: String, timestamp: Date });
    const TestModel = mongoose.model('ConnectionTest', testSchema);
    
    const testDoc = new TestModel({ 
      test: 'Connection successful', 
      timestamp: new Date() 
    });
    
    await testDoc.save();
    console.log('✅ Test document created successfully');
    
    // Clean up test document
    await TestModel.deleteOne({ _id: testDoc._id });
    console.log('🧹 Test document cleaned up');
    
    console.log('\n🎉 MongoDB is ready for your application!');
    
  } catch (error) {
    console.log('❌ MongoDB connection failed:');
    console.log('Error:', error.message);
    console.log('\n💡 Troubleshooting:');
    console.log('1. Make sure MongoDB is running on localhost:27017');
    console.log('2. Check if MongoDB service is started');
    console.log('3. Verify no firewall is blocking port 27017');
    console.log('4. Try connecting with MongoDB Compass to test');
  } finally {
    await mongoose.connection.close();
    console.log('\n🔌 Connection closed');
    process.exit(0);
  }
}

testMongoConnection();
