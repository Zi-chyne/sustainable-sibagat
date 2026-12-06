const User = require('../models/User');

// Track failed login attempts
const failedAttempts = new Map();

// Account lockout middleware
const checkAccountLockout = async (req, res, next) => {
  const { email } = req.body;
  
  if (!email) {
    return next();
  }

  const attempts = failedAttempts.get(email) || { count: 0, lastAttempt: null };
  const lockoutDuration = 30 * 60 * 1000; // 30 minutes
  const maxAttempts = 5;

  // Check if account is locked
  if (attempts.count >= maxAttempts) {
    const timeSinceLastAttempt = Date.now() - attempts.lastAttempt;
    
    if (timeSinceLastAttempt < lockoutDuration) {
      const remainingTime = Math.ceil((lockoutDuration - timeSinceLastAttempt) / 1000 / 60);
      return res.status(429).json({
        success: false,
        message: `Account temporarily locked due to too many failed login attempts. Please try again in ${remainingTime} minutes.`
      });
    } else {
      // Reset after lockout period
      failedAttempts.delete(email);
    }
  }

  req.failedAttempts = attempts;
  next();
};

// Record failed login attempt
const recordFailedAttempt = (email) => {
  const attempts = failedAttempts.get(email) || { count: 0, lastAttempt: null };
  attempts.count += 1;
  attempts.lastAttempt = Date.now();
  failedAttempts.set(email, attempts);
};

// Reset failed attempts on successful login
const resetFailedAttempts = (email) => {
  failedAttempts.delete(email);
};

// Clean up old entries periodically (every hour)
setInterval(() => {
  const now = Date.now();
  const lockoutDuration = 30 * 60 * 1000;
  
  for (const [email, attempts] of failedAttempts.entries()) {
    if (now - attempts.lastAttempt > lockoutDuration) {
      failedAttempts.delete(email);
    }
  }
}, 60 * 60 * 1000);

module.exports = {
  checkAccountLockout,
  recordFailedAttempt,
  resetFailedAttempts
};

