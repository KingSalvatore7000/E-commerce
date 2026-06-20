const { CartItem, Product } = require('../models');

exports.getCart = async (req, res) => {
  try {
    const items = await CartItem.findAll({
      where: { userId: req.user.id },
      include: [
        {
          model: Product,
          attributes: ['id', 'name', 'price', 'image_url', 'stock', 'category'],
        },
      ],
      order: [['createdAt', 'ASC']],
    });
    res.json(items);
  } catch (error) {
    console.error('Fetch cart error:', error);
    res.status(500).json({ message: 'Server error fetching cart' });
  }
};

exports.addOrUpdateCartItem = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const userId = req.user.id;

    if (!productId || quantity === undefined) {
      return res.status(400).json({ message: 'ProductId and quantity are required' });
    }

    if (quantity <= 0) {
      await CartItem.destroy({ where: { userId, productId } });
      return res.json({ message: 'Item removed from cart' });
    }

    // Check if product exists and check stock
    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.stock < quantity) {
      return res.status(400).json({ message: `Insufficient stock. Only ${product.stock} items left.` });
    }

    // Find or create cart item
    const [cartItem, created] = await CartItem.findOrCreate({
      where: { userId, productId },
      defaults: { quantity },
    });

    if (!created) {
      cartItem.quantity = quantity;
      await cartItem.save();
    }

    const updatedItem = await CartItem.findOne({
      where: { id: cartItem.id },
      include: [Product],
    });

    res.json({ message: 'Cart updated successfully', cartItem: updatedItem });
  } catch (error) {
    console.error('Update cart item error:', error);
    res.status(500).json({ message: 'Server error updating cart' });
  }
};

exports.deleteCartItem = async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.user.id;

    await CartItem.destroy({ where: { userId, productId } });
    res.json({ message: 'Item removed from cart' });
  } catch (error) {
    console.error('Remove cart item error:', error);
    res.status(500).json({ message: 'Server error removing item from cart' });
  }
};
