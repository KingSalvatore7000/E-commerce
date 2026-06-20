const { Product } = require('../models');
const { Op } = require('sequelize');

exports.getAllProducts = async (req, res) => {
  try {
    const { search, category, sort } = req.query;
    const whereClause = {};

    if (search) {
      whereClause.name = { [Op.substring]: search };
    }

    if (category) {
      whereClause.category = category;
    }

    let orderClause = [['createdAt', 'DESC']];
    if (sort) {
      if (sort === 'price_asc') {
        orderClause = [['price', 'ASC']];
      } else if (sort === 'price_desc') {
        orderClause = [['price', 'DESC']];
      } else if (sort === 'name_asc') {
        orderClause = [['name', 'ASC']];
      } else if (sort === 'name_desc') {
        orderClause = [['name', 'DESC']];
      }
    }

    const products = await Product.findAll({
      where: whereClause,
      order: orderClause,
    });

    // Extract unique categories for catalog navigation sidebar
    const categories = await Product.findAll({
      attributes: ['category'],
      group: ['category'],
    }).then(res => res.map(p => p.category).filter(Boolean));

    res.json({ products, categories });
  } catch (error) {
    console.error('Fetch products error:', error);
    res.status(500).json({ message: 'Server error fetching products' });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    console.error('Fetch product details error:', error);
    res.status(500).json({ message: 'Server error fetching product details' });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, stock, image_url, category } = req.body;

    if (!name || price === undefined || stock === undefined) {
      return res.status(400).json({ message: 'Name, price, and stock are required' });
    }

    const product = await Product.create({
      name,
      description,
      price,
      stock,
      image_url,
      category,
    });

    res.status(201).json({ message: 'Product created successfully', product });
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({ message: 'Server error creating product' });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { name, description, price, stock, image_url, category } = req.body;
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    await product.update({
      name: name !== undefined ? name : product.name,
      description: description !== undefined ? description : product.description,
      price: price !== undefined ? price : product.price,
      stock: stock !== undefined ? stock : product.stock,
      image_url: image_url !== undefined ? image_url : product.image_url,
      category: category !== undefined ? category : product.category,
    });

    res.json({ message: 'Product updated successfully', product });
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ message: 'Server error updating product' });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    await product.destroy();
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ message: 'Server error deleting product' });
  }
};
