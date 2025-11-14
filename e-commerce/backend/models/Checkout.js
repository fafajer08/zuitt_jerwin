const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const checkoutSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User' },
  cartId: { type: Schema.Types.ObjectId, ref: 'Cart' },
  totalAmount: Number,
});

module.exports = mongoose.model('Checkout', checkoutSchema);
