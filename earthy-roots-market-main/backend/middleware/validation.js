const { body, param, query } = require('express-validator');

// Password strength validation
const passwordValidation = [
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    .withMessage('Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character')
    .trim()
    .escape()
];

// Email validation
const emailValidation = [
  body('email')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail()
    .trim()
    .escape()
];

// Name validation
const nameValidation = [
  body('name')
    .trim()
    .escape()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters')
    .matches(/^[a-zA-Z\s'-]+$/)
    .withMessage('Name can only contain letters, spaces, hyphens, and apostrophes')
];

// Product ID validation
const productIdValidation = [
  param('id')
    .trim()
    .escape()
    .isLength({ min: 1, max: 100 })
    .withMessage('Invalid product ID')
];

// Order ID validation
const orderIdValidation = [
  param('orderId')
    .trim()
    .escape()
    .matches(/^ORD-[A-Z0-9-]+$/)
    .withMessage('Invalid order ID format')
];

// User ID validation
const userIdValidation = [
  param('userId')
    .trim()
    .escape()
    .isMongoId()
    .withMessage('Invalid user ID format')
];

// Price validation
const priceValidation = [
  body('price')
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number')
    .toFloat()
];

// Quantity validation
const quantityValidation = [
  body('quantity')
    .isInt({ min: 1, max: 1000 })
    .withMessage('Quantity must be between 1 and 1000')
    .toInt()
];

// Sanitize and validate input
const sanitizeInput = (req, res, next) => {
  // Recursively sanitize all string inputs
  const sanitize = (obj) => {
    for (const key in obj) {
      if (typeof obj[key] === 'string') {
        obj[key] = obj[key].trim().replace(/[<>]/g, '');
      } else if (typeof obj[key] === 'object' && obj[key] !== null) {
        sanitize(obj[key]);
      }
    }
  };

  if (req.body) sanitize(req.body);
  if (req.query) sanitize(req.query);
  if (req.params) sanitize(req.params);

  next();
};

module.exports = {
  passwordValidation,
  emailValidation,
  nameValidation,
  productIdValidation,
  orderIdValidation,
  userIdValidation,
  priceValidation,
  quantityValidation,
  sanitizeInput
};

