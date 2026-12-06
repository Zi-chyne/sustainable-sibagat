const express = require('express');
const { body, validationResult } = require('express-validator');
const Cart = require('../models/Cart');
const auth = require('../middleware/auth');
const { priceValidation, quantityValidation } = require('../middleware/validation');

const router = express.Router();

// @route   POST /api/cart/add
// @desc    Add product to cart
// @access  Private
router.post('/add', auth, [
  body('productId')
    .trim()
    .escape()
    .isLength({ min: 1, max: 100 })
    .withMessage('Product ID is required'),
  body('name')
    .trim()
    .escape()
    .isLength({ min: 1, max: 200 })
    .withMessage('Product name is required'),
  ...priceValidation,
  body('image')
    .trim()
    .custom((image) => {
      const isRootRelativePath = image.startsWith('/') && !image.startsWith('//') && !image.includes('\\');
      if (isRootRelativePath) return true;

      try {
        const url = new URL(image);
        return ['http:', 'https:'].includes(url.protocol) && Boolean(url.hostname);
      } catch {
        return false;
      }
    })
    .withMessage('Product image must be a valid URL'),
  ...quantityValidation
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { productId, name, price, image, quantity } = req.body;
    const userId = req.user._id;

    // Find or create cart for user
    let cart = await Cart.findOne({ userId });
    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }

    // Check if product already exists in cart
    const existingItemIndex = cart.items.findIndex(item => item.productId === productId);

    if (existingItemIndex > -1) {
      // Update quantity if product exists
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      // Add new item to cart
      cart.items.push({ productId, name, price, image, quantity });
    }

    await cart.save();

    res.json({
      success: true,
      message: 'Product added to cart successfully',
      cart
    });
  } catch (error) {
    console.error('Add to cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while adding to cart'
    });
  }
});

// @route   GET /api/cart/:userId
// @desc    Get user's cart
// @access  Private
router.get('/:userId', auth, async (req, res) => {
  try {
    const userId = req.params.userId;

    // Ensure user can only access their own cart
    if (userId !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.json({
        success: true,
        cart: { items: [], totalAmount: 0 }
      });
    }

    res.json({
      success: true,
      cart
    });
  } catch (error) {
    console.error('Get cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching cart'
    });
  }
});

// @route   PUT /api/cart/update
// @desc    Update cart item quantity
// @access  Private
router.put('/update', auth, [
  body('productId').notEmpty().withMessage('Product ID is required'),
  body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { productId, quantity } = req.body;
    const userId = req.user._id;

    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    const itemIndex = cart.items.findIndex(item => item.productId === productId);
    if (itemIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Product not found in cart'
      });
    }

    cart.items[itemIndex].quantity = quantity;
    await cart.save();

    res.json({
      success: true,
      message: 'Cart updated successfully',
      cart
    });
  } catch (error) {
    console.error('Update cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating cart'
    });
  }
});

// @route   DELETE /api/cart/remove/:itemId
// @desc    Remove item from cart
// @access  Private
router.delete('/remove/:itemId', auth, async (req, res) => {
  try {
    const { itemId } = req.params;
    const userId = req.user._id;

    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    // Remove item by productId (itemId is actually productId)
    cart.items = cart.items.filter(item => item.productId !== itemId);
    await cart.save();

    res.json({
      success: true,
      message: 'Item removed from cart successfully',
      cart
    });
  } catch (error) {
    console.error('Remove from cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while removing from cart'
    });
  }
});

// @route   DELETE /api/cart/clear
// @desc    Clear entire cart
// @access  Private
router.delete('/clear', auth, async (req, res) => {
  try {
    const userId = req.user._id;

    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    cart.items = [];
    cart.totalAmount = 0;
    await cart.save();

    res.json({
      success: true,
      message: 'Cart cleared successfully',
      cart
    });
  } catch (error) {
    console.error('Clear cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while clearing cart'
    });
  }
});

module.exports = router;

