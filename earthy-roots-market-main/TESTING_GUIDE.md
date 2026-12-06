# 🧪 Earthy Roots Market - Testing Guide

## ✅ Current Status
- **Backend**: ✅ Running on http://localhost:5000
- **Frontend**: ✅ Running on http://localhost:8082  
- **MongoDB**: ✅ Connected to localhost:27017
- **API Health**: ✅ All endpoints responding

## 🎯 Manual Testing Checklist

### 1. Open the Application
Go to: **http://localhost:8082**

### 2. Test User Registration
- [ ] Click "Register" or "Sign Up"
- [ ] Fill in the form:
  - Name: Your Name
  - Email: test@example.com
  - Password: password123
- [ ] Submit the form
- [ ] ✅ Should show success message and log you in automatically

### 3. Test User Login
- [ ] If not already logged in, click "Login"
- [ ] Use the credentials you just created
- [ ] ✅ Should successfully log you in

### 4. Test Product Browsing
- [ ] Browse the product catalog
- [ ] View product details
- [ ] ✅ Products should load and display properly

### 5. Test Cart Functionality
- [ ] Add items to cart by clicking "Add to Cart"
- [ ] ✅ Should see cart icon update with item count
- [ ] Click on cart to view items
- [ ] ✅ Should show added items with correct details
- [ ] Try updating quantities
- [ ] ✅ Should update totals correctly
- [ ] Try removing items
- [ ] ✅ Should remove items and update totals

### 6. Test Checkout Process
- [ ] With items in cart, proceed to checkout
- [ ] Fill in shipping address
- [ ] ✅ Should create order successfully
- [ ] ✅ Cart should be cleared after successful order

### 7. Test Error Handling
- [ ] Try logging in with wrong credentials
- [ ] ✅ Should show appropriate error message
- [ ] Try accessing cart without being logged in
- [ ] ✅ Should prompt to log in

## 🔧 Troubleshooting

### If you see "Failed to fetch" errors:
1. ✅ Backend is running (we confirmed this)
2. ✅ MongoDB is connected (we confirmed this)
3. ✅ CORS is configured (we fixed this)
4. ✅ API endpoints are working (we tested this)

### If registration/login doesn't work:
- Check browser console for error messages
- Verify you're using valid email format
- Password must be at least 6 characters

### If cart operations fail:
- Make sure you're logged in first
- Check browser console for error messages

## 🎉 Expected Results

After testing, you should be able to:
- ✅ Register new users
- ✅ Login existing users  
- ✅ Browse products
- ✅ Add/remove items from cart
- ✅ Update cart quantities
- ✅ Complete checkout process
- ✅ View order history

## 🚀 Your Application is Ready!

**Frontend**: http://localhost:8082
**Backend API**: http://localhost:5000/api
**Health Check**: http://localhost:5000/api/health

All "failed to fetch" errors should now be resolved! 🎊
