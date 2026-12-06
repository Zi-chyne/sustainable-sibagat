const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const { 
  generalLimiter, 
  sanitizeMongo, 
  xssProtection, 
  hppProtection 
} = require('./middleware/security');
const { sanitizeInput } = require('./middleware/validation');

// Load environment variables
dotenv.config();

const app = express();

// Security Headers with Helmet
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'"],
      fontSrc: ["'self'"],
      objectSrc: ["'none'"],
      mediaSrc: ["'self'"],
      frameSrc: ["'none'"],
    },
  },
  crossOriginEmbedderPolicy: false,
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// CORS Configuration - More restrictive
const allowedOrigins = process.env.ALLOWED_ORIGINS 
  ? process.env.ALLOWED_ORIGINS.split(',')
  : ['http://localhost:3000', 'http://localhost:5173', 'http://localhost:8080', 'http://127.0.0.1:3000', 'http://127.0.0.1:5173', 'http://127.0.0.1:8080'];

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  exposedHeaders: [],
  maxAge: 86400 // 24 hours
}));

// Rate limiting
app.use('/api/', generalLimiter);

// Body parser with size limits
app.use(express.json({ 
  limit: '1mb', // Reduced from 10mb for security
  strict: true 
}));
app.use(express.urlencoded({ 
  extended: true, 
  limit: '1mb',
  parameterLimit: 10 // Limit number of parameters
}));

// Cookie parser
app.use(cookieParser(process.env.COOKIE_SECRET || process.env.JWT_SECRET));

// Security middleware
// Disabled built-in sanitizer to avoid compatibility issue with express-mongo-sanitize
// A safer custom sanitizer is implemented in middleware/security.js
// app.use(sanitizeMongo); // Prevent NoSQL injection
app.use(xssProtection); // Prevent XSS attacks
app.use(hppProtection); // Prevent HTTP Parameter Pollution
app.use(sanitizeInput); // Custom input sanitization

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/cart', require('./routes/cart'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/admin', require('./routes/admin'));

// Health check endpoint (no sensitive info)
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok',
    timestamp: new Date().toISOString()
  });
});

// 404 handler - must be after all routes
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');
app.use(notFoundHandler);
app.use(errorHandler);

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/earthy-roots-market');
    console.log('✅ MongoDB connected successfully');
    console.log('📊 Database:', process.env.MONGODB_URI || 'mongodb://localhost:27017/earthy-roots-market');
    return true;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    console.log('\n💡 Solutions:');
    console.log('1. Install MongoDB Community Edition');
    console.log('2. Start MongoDB service:');
    console.log('   - Windows: Start "MongoDB" service or run "mongod"');
    console.log('   - macOS: brew services start mongodb/brew/mongodb-community');
    console.log('   - Linux: sudo systemctl start mongod');
    console.log('3. Check if port 27017 is available');
    console.log('4. Run "npm run check-db" to test MongoDB connection');
    console.log('⚠️ Starting server without MongoDB. Database-backed routes may fail until MongoDB is available.');
    return false;
  }
};

// Start server
const PORT = process.env.PORT || 5000;

connectDB().then((connected) => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`🌐 API Base URL: http://localhost:${PORT}/api`);
    console.log(`💚 Health Check: http://localhost:${PORT}/api/health`);
    console.log('📝 Ready to accept requests!');
    // Diagnostic: list middleware order for debugging
    try {
      if (app._router && app._router.stack) {
        const detailed = app._router.stack.map((s, i) => {
          return {
            index: i,
            name: s.name || (s.handle && s.handle.name) || '<anonymous>',
            route: s.route && s.route.path ? s.route.path : null
          };
        });
        console.log('🔍 Middleware stack length:', detailed.length);
        console.log('🔍 Middleware stack details:', JSON.stringify(detailed.slice(0, 25), null, 2));
      } else {
        console.log('🔍 No router stack available');
      }
    } catch (e) {
      console.log('Could not inspect middleware stack:', e.message);
    }
    if (!connected) {
      console.log('⚠️ Backend is running without a MongoDB connection. Some functionality will be unavailable.');
    }
  });
});

