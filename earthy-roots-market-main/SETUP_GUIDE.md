# Earthy Roots Market - Setup Guide

## Prerequisites

1. **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
2. **MongoDB** - [Download here](https://www.mongodb.com/try/download/community)

## Quick Setup

### Option 1: Use the Batch Files (Windows)
1. Double-click `start-both.bat` to start both backend and frontend servers
2. Or run them separately:
   - `start-backend.bat` for backend only
   - `start-frontend.bat` for frontend only

### Option 2: Manual Setup

#### 1. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
npm install
```

#### 2. Start MongoDB
Make sure MongoDB is running on your system:
- **Windows**: Start MongoDB service or run `mongod`
- **macOS**: `brew services start mongodb/brew/mongodb-community`
- **Linux**: `sudo systemctl start mongod`

#### 3. Start the Servers

**Backend (Terminal 1):**
```bash
cd backend
npm start
```

**Frontend (Terminal 2):**
```bash
npm run dev
```

## Application URLs

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/api/health

## Troubleshooting

### "Failed to fetch" errors:
1. Ensure both servers are running
2. Check that MongoDB is running
3. Verify no firewall is blocking the ports
4. Check browser console for detailed error messages

### MongoDB Connection Issues:
1. Install MongoDB Community Edition
2. Start the MongoDB service
3. Default connection: `mongodb://localhost:27017`

### Port Conflicts:
- Backend uses port 5000
- Frontend uses port 5173
- Make sure these ports are available

## Features

- User authentication (register/login)
- Product catalog
- Shopping cart
- Order management
- Responsive design

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Cart
- `POST /api/cart/add` - Add item to cart
- `GET /api/cart/:userId` - Get user's cart
- `PUT /api/cart/update` - Update cart item
- `DELETE /api/cart/remove/:itemId` - Remove item
- `DELETE /api/cart/clear` - Clear cart

### Orders
- `POST /api/orders/create` - Create order
- `GET /api/orders/user/:userId` - Get user orders
- `GET /api/orders/:orderId` - Get specific order

## Environment Variables

The backend uses these environment variables (already configured in `.env`):
- `PORT=5000`
- `MONGODB_URI=mongodb://localhost:27017/earthy-roots-market`
- `JWT_SECRET=your-super-secret-jwt-key-change-this-in-production`
- `JWT_EXPIRE=30d`
- `NODE_ENV=development`

## Development

The application includes:
- Error handling with timeout and retry logic
- CORS configuration for local development
- Input validation
- JWT authentication
- MongoDB integration
- React with TypeScript
- Tailwind CSS for styling
- Shadcn/ui components
