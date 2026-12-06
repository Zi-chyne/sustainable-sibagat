# E-commerce Cart and Buy System Setup

This document explains how to set up and run the complete e-commerce cart and buy system with React.js frontend and Node.js/Express backend.

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

## Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd earthy-roots-market-main/backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Configuration:**
   The `.env` file is already created with default values:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/earthy-roots-market
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRE=7d
   ```

4. **Start MongoDB:**
   - If using local MongoDB: `mongod`
   - If using MongoDB Atlas: Update the `MONGODB_URI` in `.env`

5. **Start the backend server:**
   ```bash
   npm run dev
   ```
   The backend will run on http://localhost:5000

## Google and Facebook Sign-In

1. Copy the OAuth-related variables from `backend/.env.example` into the existing `backend/.env`; preserve its MongoDB URI and JWT secret. Set `OAUTH_STATE_SECRET` to a separate random secret.
2. Create a Google OAuth web client and a Facebook Login app. Add these exact authorized redirect URIs to the provider settings:
   - Google: `http://localhost:5000/api/auth/google/callback`
   - Facebook: `http://localhost:5000/api/auth/facebook/callback`
3. Copy each provider's client ID and secret into `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `FACEBOOK_APP_ID`, and `FACEBOOK_APP_SECRET` in `backend/.env`.
4. Keep `OAUTH_FRONTEND_URL=http://localhost:8080` and `OAUTH_API_BASE_URL=http://localhost:5000/api` for local development. For deployment, use your HTTPS frontend and API URLs, and register the resulting callback URLs with both providers.
5. Restart the backend. New social accounts use the same JWT login as password accounts. If an email already belongs to a password account, sign in with that account first; social sign-in will not silently link identities.

Never commit `backend/.env` or share its provider secrets. The OAuth state secret can be generated with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`.

## Frontend Setup

1. **Navigate to the main project directory:**
   ```bash
   cd earthy-roots-market-main
   ```

2. **Install dependencies (if not already installed):**
   ```bash
   npm install
   ```

3. **Start the frontend development server:**
   ```bash
   npm run dev
   ```
   The frontend will run on http://localhost:5173

## Features Implemented

### Backend (Node.js/Express + MongoDB)

- **Authentication System:**
  - User registration and login with JWT tokens
  - Password hashing with bcryptjs
  - Protected routes with authentication middleware

- **Cart Management:**
  - `POST /api/cart/add` - Add product to cart
  - `GET /api/cart/:userId` - Get user's cart
  - `PUT /api/cart/update` - Update item quantity
  - `DELETE /api/cart/remove/:itemId` - Remove item from cart
  - `DELETE /api/cart/clear` - Clear entire cart

- **Order Management:**
  - `POST /api/orders/create` - Create order (checkout)
  - `GET /api/orders/user/:userId` - Get user's orders
  - `GET /api/orders/:orderId` - Get specific order

- **Database Models:**
  - User model with authentication
  - Cart model with user association
  - Order model with order tracking

### Frontend (React.js + TypeScript)

- **Authentication:**
  - Login and Register modals
  - JWT token management
  - User context for state management

- **Cart System:**
  - Add to cart functionality on product cards
  - Cart context for global state management
  - Real-time cart updates
  - Quantity increment/decrement
  - Item removal
  - Cart item count in navbar

- **Checkout Process:**
  - Shipping address form
  - Order summary
  - Order confirmation
  - Cart clearing after successful order

- **UI Components:**
  - Updated Navbar with auth and cart
  - Product cards with add to cart buttons
  - Complete cart page with item management
  - Checkout modal with form validation
  - Toast notifications for user feedback

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Cart
- `POST /api/cart/add` - Add item to cart (protected)
- `GET /api/cart/:userId` - Get user's cart (protected)
- `PUT /api/cart/update` - Update cart item (protected)
- `DELETE /api/cart/remove/:itemId` - Remove cart item (protected)
- `DELETE /api/cart/clear` - Clear cart (protected)

### Orders
- `POST /api/orders/create` - Create order (protected)
- `GET /api/orders/user/:userId` - Get user orders (protected)
- `GET /api/orders/:orderId` - Get specific order (protected)

## Usage Flow

1. **User Registration/Login:**
   - Click "Sign Up" or "Sign In" in the navbar
   - Fill in the required information
   - User is automatically logged in after registration

2. **Shopping:**
   - Browse products on the Products page
   - Click "Add to Cart" on any product
   - Cart count updates in the navbar

3. **Cart Management:**
   - Click the cart icon in the navbar
   - View all cart items
   - Update quantities using +/- buttons
   - Remove items using the trash icon
   - See live total updates

4. **Checkout:**
   - Click "Proceed to Checkout" in the cart
   - Fill in shipping address
   - Review order summary
   - Place order (Cash on Delivery)
   - Receive order confirmation with order ID

## Error Handling

- Form validation on all inputs
- API error handling with user-friendly messages
- Authentication checks before cart operations
- Stock availability validation (can be extended)
- Network error handling

## Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Protected API routes
- Input validation and sanitization
- User-specific cart and order access

## Technologies Used

### Backend
- Node.js & Express.js
- MongoDB & Mongoose
- JWT for authentication
- bcryptjs for password hashing
- express-validator for input validation
- CORS for cross-origin requests

### Frontend
- React.js with TypeScript
- React Router for navigation
- Context API for state management
- Tailwind CSS for styling
- Radix UI components
- Sonner for toast notifications
- Lucide React for icons

## Development Notes

- The application uses localStorage for JWT token persistence
- Cart state is synchronized with the backend
- All API calls include proper error handling
- The UI is responsive and mobile-friendly
- Toast notifications provide user feedback for all actions

## Production Considerations

- Change JWT_SECRET to a secure random string
- Use environment variables for all sensitive data
- Implement proper logging
- Add rate limiting
- Use HTTPS in production
- Implement proper payment gateway integration
- Add inventory management
- Implement order status tracking
- Add email notifications

