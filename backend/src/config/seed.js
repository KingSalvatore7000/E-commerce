const { Product, User } = require('../models');
const { initDatabase, sequelize } = require('./db');
const bcrypt = require('bcryptjs');

const initialProducts = [
  {
    name: 'Echo Dot (5th Gen, 2022 release)',
    description: 'Smart speaker with Alexa. Enjoy an improved audio experience compared to any previous Echo Dot with Alexa for clearer vocals, deeper bass and vibrant sound in any room.',
    price: 49.99,
    stock: 50,
    category: 'Electronics',
    image_url: 'https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Kindle Paperwhite (16 GB)',
    description: 'Now with a 6.8" display and thinner borders, adjustable warm light, up to 10 weeks of battery life, and 20% faster page turns.',
    price: 139.99,
    stock: 35,
    category: 'Electronics',
    image_url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Sony WH-1000XM4 Wireless Headphones',
    description: 'Industry-leading noise canceling with Dual Noise Sensor technology. Next-level music with Edge-AI, co-developed with Sony Music Studios Tokyo.',
    price: 348.00,
    stock: 20,
    category: 'Electronics',
    image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Instant Pot Duo 7-in-1 Smart Cooker',
    description: 'Pressure cooker, slow cooker, rice cooker, yogurt maker, steamer, sauté pan and food warmer. Employs the latest 3rd generation technology with an embedded microprocessor.',
    price: 89.99,
    stock: 15,
    category: 'Home & Kitchen',
    image_url: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Keurig K-Classic Coffee Maker',
    description: 'Brew 4 cup sizes (6, 8, 10, or 12 oz) to brew your favorite strength. A large 48 oz water reservoir allows you to brew 6+ cups before having to refill.',
    price: 79.99,
    stock: 3,
    category: 'Home & Kitchen',
    image_url: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Atomic Habits by James Clear',
    description: 'An Easy & Proven Way to Build Good Habits & Break Bad Ones. Tiny Changes, Remarkable Results.',
    price: 11.98,
    stock: 100,
    category: 'Books',
    image_url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'The Hobbit by J.R.R. Tolkien',
    description: 'A glorious edition of J.R.R. Tolkien\'s masterpiece, featuring the complete text and illustrations by the author himself.',
    price: 14.99,
    stock: 45,
    category: 'Books',
    image_url: 'https://images.unsplash.com/photo-1629992101753-56c19f18a671?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Champion Men\'s Powerblend Hoodie',
    description: 'A standard fit hoodie made with a soft cotton-polyester blend that resists shrinking and pilling. Features double-needle construction for durability.',
    price: 29.99,
    stock: 60,
    category: 'Apparel',
    image_url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80',
  },
];

async function seed() {
  await initDatabase();
  await sequelize.sync({ force: false });

  // Seed Admin if not exists
  const adminEmail = 'admin@amazon.com';
  const existingAdmin = await User.findOne({ where: { email: adminEmail } });
  if (!existingAdmin) {
    const adminPasswordHash = await bcrypt.hash('admin123', 10);
    await User.create({
      name: 'Amazon Admin',
      email: adminEmail,
      password: adminPasswordHash,
      role: 'admin',
    });
    console.log('Admin user seeded (admin@amazon.com / admin123).');
  }

  // Seed User if not exists
  const userEmail = 'user@amazon.com';
  const existingUser = await User.findOne({ where: { email: userEmail } });
  if (!existingUser) {
    const userPasswordHash = await bcrypt.hash('user123', 10);
    await User.create({
      name: 'John Doe',
      email: userEmail,
      password: userPasswordHash,
      role: 'user',
    });
    console.log('Regular user seeded (user@amazon.com / user123).');
  }

  // Seed Products
  const count = await Product.count();
  if (count === 0) {
    await Product.bulkCreate(initialProducts);
    console.log('Initial products seeded successfully.');
  } else {
    console.log('Products table already contains data. Skipping seed.');
  }

  process.exit(0);
}

seed().catch(err => {
  console.error('Seeding failed:', err);
  process.exit(1);
});
