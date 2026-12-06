# Admin System Setup Guide

## Overview

The admin system allows authorized users (admins and superadmins) to:
- View all orders with customer information
- Track who bought which items
- Manage order statuses
- View all users
- Manage user roles (superadmin only)
- View dashboard statistics

## Features

### Admin Roles

1. **User** (default)
   - Regular customer access
   - Can place orders and manage cart

2. **Admin**
   - Can view all orders and users
   - Can update order statuses
   - Can view dashboard statistics
   - Cannot change user roles

3. **Superadmin**
   - All admin privileges
   - Can change user roles (promote/demote users)
   - Full system control

## Creating an Admin User

### Option 1: Using the Script (Recommended)

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Run the create-admin script:
   ```bash
   node scripts/create-admin.js <email> <password> <name>
   ```

   Example:
   ```bash
   node scripts/create-admin.js admin@example.com admin123 "Super Admin"
   ```

3. The script will:
   - Create a new superadmin user if email doesn't exist
   - Update existing user to superadmin if email exists
   - Hash the password automatically

### Option 2: Manual Database Update

1. Register a regular user through the app
2. Connect to MongoDB (using MongoDB Compass or mongo shell)
3. Find the user document and update the role:
   ```javascript
   db.users.updateOne(
     { email: "admin@example.com" },
     { $set: { role: "superadmin" } }
   )
   ```

### Option 3: Using MongoDB Compass

1. Open MongoDB Compass
2. Connect to your database
3. Navigate to the `users` collection
4. Find your user document
5. Edit the document and add/change:
   ```json
   {
     "role": "superadmin"
   }
   ```

## Accessing the Admin Dashboard

1. **Login** as an admin/superadmin user
2. Click on your **user icon** in the navbar
3. Select **"Admin Dashboard"** from the dropdown menu
4. Or navigate directly to: `http://localhost:8080/admin`

## Admin Dashboard Features

### Statistics Overview
- Total Users count
- Total Orders count
- Total Revenue (from paid orders)
- Pending Orders count

### Orders Management
- View all orders with customer details
- See order items, amounts, and shipping addresses
- Update order status (pending → confirmed → processing → shipped → delivered)
- Filter and search orders
- View payment status

### Users Management
- View all registered users
- See user roles and join dates
- **Superadmin only**: Change user roles (promote to admin, demote to user, etc.)

## API Endpoints

### Admin Routes (Protected - Admin/Superadmin only)

- `GET /api/admin/orders` - Get all orders
- `GET /api/admin/orders/:orderId` - Get specific order
- `PUT /api/admin/orders/:orderId/status` - Update order status
- `GET /api/admin/users` - Get all users
- `GET /api/admin/stats` - Get dashboard statistics
- `PUT /api/admin/users/:userId/role` - Update user role (Superadmin only)

## Security Notes

1. **Environment Variables**: Make sure `JWT_SECRET` is set in your `.env` file
2. **Password Security**: Change default admin passwords immediately
3. **Role Protection**: Admin routes are protected by middleware
4. **Frontend Protection**: Admin dashboard checks user role before rendering
5. **Backend Validation**: All admin routes verify user role on the server

## Troubleshooting

### "Access denied" error
- Ensure you're logged in as an admin/superadmin
- Check that your user role is set correctly in the database
- Verify your JWT token is valid

### Admin dashboard not showing
- Check browser console for errors
- Verify you're logged in
- Ensure your user has `role: 'admin'` or `role: 'superadmin'` in the database

### Cannot create admin user
- Ensure MongoDB is running
- Check database connection string in `.env`
- Verify the script has correct permissions
- Check for duplicate email errors

## Best Practices

1. **Create Multiple Admins**: Have at least 2 superadmin accounts for redundancy
2. **Regular Audits**: Periodically review admin users and their activities
3. **Strong Passwords**: Use strong, unique passwords for admin accounts
4. **Role Hierarchy**: Use `admin` for regular staff, `superadmin` only for owners
5. **Monitor Access**: Keep track of who has admin access

## Example Workflow

1. **Create Superadmin**:
   ```bash
   node scripts/create-admin.js owner@company.com SecurePass123 "Owner"
   ```

2. **Login** as superadmin

3. **Access Dashboard**: Click user icon → Admin Dashboard

4. **View Orders**: See all customer orders with buyer information

5. **Update Order Status**: Change order from "pending" to "confirmed"

6. **Promote User**: Change a trusted user's role to "admin"

7. **View Statistics**: Monitor total revenue, orders, and users

## Support

For issues or questions:
- Check the main README.md
- Review MongoDB setup in MONGODB_SETUP.md
- Check server logs for detailed error messages

