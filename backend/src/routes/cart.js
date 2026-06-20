const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const authMiddleware = require('../middlewares/authMiddleware');

router.use(authMiddleware);

router.get('/', cartController.getCart);
router.post('/', cartController.addOrUpdateCartItem);
router.delete('/:productId', cartController.deleteCartItem);

module.exports = router;
