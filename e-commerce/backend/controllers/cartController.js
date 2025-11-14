const mongoose = require('mongoose');
const Cart = require('../models/Cart');

exports.getCart = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.params.userId);  // Ensure ObjectId is created correctly
    console.log('Fetching cart for User ID:', userId);
    const cart = await Cart.findOne({ userId: userId }).populate('products.productId');
    if (!cart) {
      console.log('Cart not found for User ID:', userId);
      return res.status(404).json({ message: 'Cart not found' });
    }
    console.log('Cart found:', cart);
    res.json(cart);
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

exports.addToCart = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.params.userId);  // Ensure ObjectId is created correctly
    console.log('Add to Cart - User ID:', userId);
    console.log('Add to Cart - Request Body:', req.body);

    let cart = await Cart.findOne({ userId: userId });
    if (cart) {
      console.log('Cart exists. Adding product to cart.');
      cart.products.push(req.body);
      await cart.save();
    } else {
      console.log('Cart does not exist. Creating new cart.');
      cart = new Cart({ userId: userId, products: [req.body] });
      await cart.save();
    }
    res.json(cart);
  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.params.userId);  // Ensure ObjectId is created correctly
    console.log('Removing from Cart - User ID:', userId);
    const cart = await Cart.findOne({ userId: userId });
    cart.products = cart.products.filter(product => product.productId.toString() !== req.params.productId);
    await cart.save();
    res.json(cart);
  } catch (error) {
    console.error('Error removing from cart:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};
