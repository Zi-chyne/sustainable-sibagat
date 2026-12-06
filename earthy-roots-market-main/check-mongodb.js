import { MongoClient } from 'mongodb';

async function checkMongoDB() {
  const uri = 'mongodb://localhost:27017';
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });

  try {
    console.log('Checking MongoDB connection...');
    await client.connect();
    console.log('✅ MongoDB is running and accessible');
    
    // List databases to confirm connection
    const admin = client.db().admin();
    const dbs = await admin.listDatabases();
    console.log('📊 Available databases:', dbs.databases.map(db => db.name).join(', '));
    
  } catch (error) {
    console.log('❌ MongoDB connection failed:');
    console.log('Error:', error.message);
    console.log('\n💡 Solutions:');
    console.log('1. Install MongoDB Community Edition');
    console.log('2. Start MongoDB service:');
    console.log('   - Windows: Start "MongoDB" service or run "mongod"');
    console.log('   - macOS: brew services start mongodb/brew/mongodb-community');
    console.log('   - Linux: sudo systemctl start mongod');
    console.log('3. Check if port 27017 is available');
  } finally {
    await client.close();
  }
}

checkMongoDB();
