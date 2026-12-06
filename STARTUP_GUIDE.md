# 🚀 Earthy Roots Market - Quick Start Guide

## One-Command Startup

Now you can start both frontend and backend with a single command!

### Option 1: Using npm (Recommended)
```bash
npm start
```

### Option 2: Using the batch file (Windows)
```bash
start-app.bat
```

## What Happens When You Run `npm start`

1. **Backend Server** starts on `http://localhost:5000`
   - Connects to MongoDB
   - Serves API endpoints
   - Handles authentication, cart, and orders

2. **Frontend Server** starts on `http://localhost:8080` (or next available port)
   - Serves the React application
   - Connects to backend API
   - Provides the user interface

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | 🚀 Start both backend and frontend |
| `npm run start:backend` | Start only the backend server |
| `npm run start:frontend` | Start only the frontend server |
| `npm run dev` | Same as `npm start` |
| `npm run install:all` | Install dependencies for both frontend and backend |
| `npm run build` | Build the frontend for production |

## Prerequisites

Before running `npm start`, make sure:

1. **MongoDB is running**
   - Windows: MongoDB service should be started
   - macOS: `brew services start mongodb/brew/mongodb-community`
   - Linux: `sudo systemctl start mongod`

2. **Dependencies are installed**
   ```bash
   npm run install:all
   ```

## Output Explanation

When you run `npm start`, you'll see colored output:
- 🔵 **BACKEND** (Blue) - Backend server logs
- 🟢 **FRONTEND** (Green) - Frontend server logs

## Stopping the Servers

Press `Ctrl+C` in the terminal to stop both servers.

## Troubleshooting

### "MongoDB connection error"
- Ensure MongoDB service is running
- Check if port 27017 is available

### "Port already in use"
- The frontend will automatically find the next available port
- Backend uses port 5000 (make sure it's free)

### "Failed to fetch" errors
- Make sure both servers are running
- Check that backend is responding at http://localhost:5000/api/health

## Application URLs

Once started:
- **Frontend**: http://localhost:8080 (or shown port)
- **Backend API**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/api/health

## Features Ready to Test

✅ User Registration & Login
✅ Product Catalog
✅ Shopping Cart
✅ Checkout Process
✅ Order Management
✅ Responsive Design

Enjoy your full-stack e-commerce application! 🛒🌱
