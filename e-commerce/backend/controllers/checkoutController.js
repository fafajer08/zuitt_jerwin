const Checkout = require('../models/Checkout');
const Cart = require('../models/Cart');

exports.createCheckout = async (req, res) => {
  const { userId, cartId, totalPrice } = req.body;
  try {
    const newCheckout = new Checkout({ userId, cartId, totalPrice });
    await newCheckout.save();
    
    // Clear the cart after placing the order
    await Cart.findOneAndUpdate({ userId: userId }, { $set: { products: [] } });

    res.json(newCheckout);
  } catch (error) {
    console.error('Error creating checkout:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

exports.getCheckouts = async (req, res) => {
  try {
    const checkouts = await Checkout.find({ userId: req.params.userId }).populate('cartId');
    res.json(checkouts);
  } catch (error) {
    console.error('Error fetching checkouts:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};
