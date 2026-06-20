const { Order, OrderItem, CartItem, Product, User } = require('../models');
const { sequelize } = require('../config/db');

exports.checkout = async (req, res) => {
  const transaction = await sequelize.transaction();
  try {
    const userId = req.user.id;
    const { shippingAddress, contactPhone } = req.body;

    if (!shippingAddress || !contactPhone) {
      await transaction.rollback();
      return res.status(400).json({ message: 'Shipping address and contact phone are required' });
    }

    // Get cart items
    const cartItems = await CartItem.findAll({
      where: { userId },
      include: [Product],
      transaction,
    });

    if (cartItems.length === 0) {
      await transaction.rollback();
      return res.status(400).json({ message: 'Your cart is empty' });
    }

    // Validate stock and calculate total
    let totalAmount = 0;
    for (const item of cartItems) {
      if (!item.Product) {
        await transaction.rollback();
        return res.status(404).json({ message: `Product associated with cart item not found` });
      }
      if (item.Product.stock < item.quantity) {
        await transaction.rollback();
        return res.status(400).json({ 
          message: `Insufficient stock for product "${item.Product.name}". Available: ${item.Product.stock}, requested: ${item.quantity}` 
        });
      }
      totalAmount += parseFloat(item.Product.price) * item.quantity;
    }

    // Create the order
    const order = await Order.create({
      userId,
      totalAmount,
      shippingAddress,
      contactPhone,
      status: 'pending',
    }, { transaction });

    // Create order items and decrement product stock
    for (const item of cartItems) {
      await OrderItem.create({
        orderId: order.id,
        productId: item.productId,
        quantity: item.quantity,
        price: item.Product.price,
      }, { transaction });

      // Decrement stock
      await item.Product.decrement('stock', { by: item.quantity, transaction });
    }

    // Clear cart
    await CartItem.destroy({
      where: { userId },
      transaction,
    });

    // Commit transaction
    await transaction.commit();

    // Fetch the complete order with its items to return
    const completedOrder = await Order.findOne({
      where: { id: order.id },
      include: [
        {
          model: OrderItem,
          include: [Product],
        },
      ],
    });

    res.status(201).json({ message: 'Order placed successfully', order: completedOrder });
  } catch (error) {
    await transaction.rollback();
    console.error('Checkout error:', error);
    res.status(500).json({ message: 'Server error during checkout' });
  }
};

exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { userId: req.user.id },
      include: [
        {
          model: OrderItem,
          include: [
            {
              model: Product,
              attributes: ['id', 'name', 'price', 'image_url', 'category'],
            },
          ],
        },
      ],
      order: [['createdAt', 'DESC']],
    });
    res.json(orders);
  } catch (error) {
    console.error('Fetch user orders error:', error);
    res.status(500).json({ message: 'Server error fetching orders' });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      include: [
        {
          model: User,
          attributes: ['id', 'name', 'email'],
        },
        {
          model: OrderItem,
          include: [Product],
        },
      ],
      order: [['createdAt', 'DESC']],
    });
    res.json(orders);
  } catch (error) {
    console.error('Fetch all orders error:', error);
    res.status(500).json({ message: 'Server error fetching all orders' });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid or missing status' });
    }

    const order = await Order.findByPk(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    order.status = status;
    await order.save();

    res.json({ message: 'Order status updated successfully', order });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ message: 'Server error updating order status' });
  }
};

exports.getStats = async (req, res) => {
  try {
    const totalOrders = await Order.count();
    
    const totalSalesResult = await Order.sum('totalAmount', {
      where: {
        status: ['pending', 'processing', 'shipped', 'delivered']
      }
    });
    const totalSales = totalSalesResult || 0;

    const totalUsers = await User.count({ where: { role: 'user' } });
    
    const lowStockProducts = await Product.findAll({
      where: {
        stock: {
          [sequelize.Sequelize.Op.lt]: 5
        }
      }
    });

    res.json({
      totalOrders,
      totalSales: parseFloat(totalSales).toFixed(2),
      totalUsers,
      lowStockProducts: lowStockProducts.length,
      lowStockDetails: lowStockProducts
    });
  } catch (error) {
    console.error('Fetch stats error:', error);
    res.status(500).json({ message: 'Server error fetching admin stats' });
  }
};

