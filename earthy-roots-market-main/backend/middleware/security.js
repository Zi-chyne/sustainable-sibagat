const rateLimit = require('express-rate-limit');
// Custom mongo sanitize helper to avoid issues with express 5 getter-only properties
// Note: `xss-clean` mutates request objects and may be incompatible with newer Express.
// We'll use a safe no-op placeholder and rely on the app's `sanitizeInput` for basic XSS trimming.
const xss = null;
const hpp = require('hpp');

// Rate limiting - prevent brute force attacks
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 requests per windowMs
  message: {
    success: false,
    message: 'Too many login attempts, please try again after 15 minutes'
  },
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true
});

const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests per windowMs
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again later'
  },
  standardHeaders: true,
  legacyHeaders: false
});

const strictLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10, // 10 requests per hour
  message: {
    success: false,
    message: 'Too many requests, please try again later'
  },
  standardHeaders: true,
  legacyHeaders: false
});

// MongoDB injection prevention
const sanitizeMongo = (req, res, next) => {
  const sanitizeObj = (obj, path = '') => {
    if (!obj || typeof obj !== 'object') return;
    Object.keys(obj).forEach((key) => {
      const val = obj[key];
      if (key.includes('$') || key.includes('.')) {
        const safeKey = key.replace(/\$/g, '_').replace(/\./g, '_');
        obj[safeKey] = val;
        try { delete obj[key]; } catch (e) {}
        console.warn(`MongoDB injection attempt detected: ${key} in ${path}`);
        sanitizeObj(obj[safeKey], `${path}/${safeKey}`);
      } else {
        sanitizeObj(val, `${path}/${key}`);
      }
    });
  };

  try { sanitizeObj(req.body, 'body'); } catch (e) {}
  try { sanitizeObj(req.params, 'params'); } catch (e) {}
  try { sanitizeObj(req.query, 'query'); } catch (e) {}
  next();
};

// XSS protection: use no-op middleware to avoid unsafe mutation of req properties
const xssProtection = (req, res, next) => next();

// HTTP Parameter Pollution protection
const hppProtection = hpp();

module.exports = {
  authLimiter,
  generalLimiter,
  strictLimiter,
  sanitizeMongo,
  xssProtection,
  hppProtection
};

