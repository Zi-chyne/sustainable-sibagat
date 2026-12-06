# Quick Admin Access Guide

## Step 1: Create an Admin User

You need to create an admin user first. There are two ways:

### Option A: Using the Script (Recommended)

1. Open a terminal/command prompt
2. Navigate to the backend folder:
   ```bash
   cd backend
   ```
3. Run the create-admin script:
   ```bash
   node scripts/create-admin.js your-email@example.com your-password "Your Name"
   ```
   
   Example:
   ```bash
   node scripts/create-admin.js admin@earthyroots.com admin123 "Super Admin"
   ```

4. The script will:
   - Create a new superadmin user, OR
   - Update an existing user to superadmin if the email already exists
   - Hash the password automatically

### Option B: Manual Database Update

1. Register a regular user through the website (http://localhost:8080)
2. Open MongoDB Compass or use mongo shell
3. Connect to your database: `earthy-roots-market`
4. Find the `users` collection
5. Find your user document by email
6. Edit the document and add/change:
   ```json
   {
     "role": "superadmin"
   }
   ```

## Step 2: Login as Admin

1. Go to your website: **http://localhost:8080**
2. Click **"Sign In"** in the top right corner
3. Enter your admin email and password
4. Click **"Login"**

## Step 3: Access Admin Dashboard

After logging in as admin, you have **3 ways** to access the dashboard:

### Method 1: User Menu (Easiest)
1. Click on your **user icon** (👤) in the top right corner
2. Click **"Admin Dashboard"** from the dropdown menu

### Method 2: Direct URL
Simply go to: **http://localhost:8080/admin**

### Method 3: Mobile Menu
1. Click the **hamburger menu** (☰) on mobile
2. Click **"Admin Dashboard"** (with shield icon)

## Admin Dashboard Features

Once you're in the admin dashboard, you can:

- **View Statistics**: Total users, orders, revenue, pending orders
- **Manage Orders**: 
  - See all orders with customer details
  - Track who bought which items
  - Update order status (pending → confirmed → processing → shipped → delivered)
- **Manage Users**:
  - View all registered users
  - See user roles
  - **Superadmin only**: Change user roles (promote/demote users)

## Troubleshooting

### "Access denied" Error
- Make sure you're logged in
- Verify your user has `role: "admin"` or `role: "superadmin"` in the database
- Try logging out and logging back in

### Admin Dashboard Link Not Showing
- Check that you're logged in
- Verify your user role in the database
- Clear browser cache and refresh

### Can't Create Admin User
- Make sure MongoDB is running
- Check that you're in the `backend` folder when running the script
- Verify your `.env` file has the correct `MONGODB_URI`

## Quick Commands

**Create Superadmin:**
```bash
cd backend
node scripts/create-admin.js admin@example.com password123 "Admin Name"
```

**Check if user is admin (MongoDB):**
```javascript
db.users.findOne({ email: "your-email@example.com" })
```

**Update user to admin (MongoDB):**
```javascript
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "superadmin" } }
)
```

## Need Help?

- Check `ADMIN_SETUP.md` for detailed documentation
- Verify MongoDB connection in `MONGODB_SETUP.md`
- Check server logs for error messages

