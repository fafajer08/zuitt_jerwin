const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');  // Ensure this is correct

router.get('/:userId', cartController.getCart);
router.post('/:userId/add', cartController.addToCart);
router.delete('/:userId/:productId', cartController.removeFromCart);

module.exports = router;
