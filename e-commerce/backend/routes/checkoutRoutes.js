const express = require('express');
const router = express.Router();
const checkoutController = require('../controllers/checkoutController');

router.get('/:userId', checkoutController.getCheckouts);
router.post('/', checkoutController.createCheckout);

module.exports = router;
