const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const authMiddleware = require('../middlewares/authMiddleware');
const adminMiddleware = require('../middlewares/adminMiddleware');

// All order routes require login
router.use(authMiddleware);

router.post('/', orderController.checkout);
router.get('/', orderController.getUserOrders);

// Admin-only routes
router.get('/admin/stats', adminMiddleware, orderController.getStats);
router.get('/all', adminMiddleware, orderController.getAllOrders);
router.put('/:id/status', adminMiddleware, orderController.updateOrderStatus);

module.exports = router;
