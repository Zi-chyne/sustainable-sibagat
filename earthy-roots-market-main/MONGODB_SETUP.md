# MongoDB Setup Guide

## Option 1: MongoDB Atlas (Cloud - Recommended)

### Step 1: Create MongoDB Atlas Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Click "Try Free" and create an account
3. Choose "Build a database" → "Free" tier (M0 Sandbox)

### Step 2: Create a Cluster
1. Choose a cloud provider (AWS recommended)
2. Select a region close to you
3. Name your cluster (e.g., "earthy-roots-cluster")
4. Click "Create Cluster"

### Step 3: Create Database User
1. Go to "Database Access" in the left sidebar
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Create username and password (save these!)
5. Set role to "Atlas admin" for development
6. Click "Add User"

### Step 4: Configure Network Access
1. Go to "Network Access" in the left sidebar
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development)
4. Click "Confirm"

### Step 5: Get Connection String
1. Go to "Database" in the left sidebar
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string (looks like):
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Step 6: Update Your Backend Configuration
Replace the MongoDB URI in your backend `.env` file:

```env
MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/earthy-roots-market?retryWrites=true&w=majority
```

**Important:** Replace `your-username`, `your-password`, and the cluster URL with your actual values.

---

## Option 2: Local MongoDB Installation

### Windows Installation:

1. **Download MongoDB Community Server:**
   - Visit: https://www.mongodb.com/try/download/community
   - Select Windows platform
   - Download the MSI installer

2. **Install MongoDB:**
   - Run the MSI installer
   - Choose "Complete" installation
   - Install as Windows Service (recommended)
   - Install MongoDB Compass (optional GUI)

3. **Start MongoDB:**
   ```powershell
   # If installed as service, it should start automatically
   # To start manually:
   net start MongoDB
   ```

4. **Verify Installation:**
   ```powershell
   # Check if MongoDB is running
   mongo --version
   # or
   mongod --version
   ```

5. **Create Data Directory (if needed):**
   ```powershell
   mkdir C:\data\db
   ```

### Alternative: Using Chocolatey
If you have Chocolatey installed:
```powershell
choco install mongodb
```

### Alternative: Using Docker
If you have Docker installed:
```bash
# Run MongoDB in a Docker container
docker run --name mongodb -d -p 27017:27017 mongo:latest

# Your connection string would be:
# mongodb://localhost:27017/earthy-roots-market
```

---

## Testing Your Connection

After setting up MongoDB (either Atlas or local), test the connection:

1. **Start your backend server:**
   ```bash
   cd earthy-roots-market-main/backend
   npm run dev
   ```

2. **Check the console output:**
   - You should see "MongoDB connected successfully"
   - If you see connection errors, check your connection string

3. **Test the health endpoint:**
   ```bash
   curl http://localhost:5000/api/health
   ```

---

## Troubleshooting

### Common Issues:

1. **Connection Timeout (Atlas):**
   - Check Network Access settings
   - Ensure your IP is whitelisted
   - Verify username/password in connection string

2. **Authentication Failed:**
   - Double-check username and password
   - Ensure user has proper permissions

3. **Local MongoDB Not Starting:**
   - Check if MongoDB service is running: `net start MongoDB`
   - Verify data directory exists: `C:\data\db`
   - Check MongoDB logs in Event Viewer

4. **Port Already in Use:**
   - Default MongoDB port is 27017
   - Check if another process is using the port

### Connection String Examples:

**Local MongoDB:**
```
mongodb://localhost:27017/earthy-roots-market
```

**MongoDB Atlas:**
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/earthy-roots-market?retryWrites=true&w=majority
```

**Local MongoDB with Authentication:**
```
mongodb://username:password@localhost:27017/earthy-roots-market
```

---

## Next Steps

1. Choose either Atlas (cloud) or local installation
2. Update your `.env` file with the correct connection string
3. Restart your backend server
4. Test user registration and cart functionality
5. Use MongoDB Compass or Atlas dashboard to view your data

**Recommendation:** Start with MongoDB Atlas for quick setup, then move to local installation later if needed for development preferences.
