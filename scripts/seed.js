import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import Product from '../src/models/Product.js';
import User from '../src/models/User.js';
import { connectToDatabase } from '../src/config/db.js';

async function run() {
  await connectToDatabase();
  await Product.deleteMany({});
  await User.deleteMany({});

  const adminPasswordHash = await bcrypt.hash('admin123', 12);
  const admin = await User.create({ name: 'Admin', email: 'admin@example.com', passwordHash: adminPasswordHash, isAdmin: true });

  const products = [
    {
      name: 'Classic Tee',
      description: 'Comfortable cotton t-shirt',
      price: 19.99,
      category: 'Apparel',
      imageUrl: 'https://picsum.photos/seed/shirt/400/300',
      stock: 50,
    },
    {
      name: 'Running Shoes',
      description: 'Lightweight and durable',
      price: 59.99,
      category: 'Footwear',
      imageUrl: 'https://picsum.photos/seed/shoes/400/300',
      stock: 25,
    },
    {
      name: 'Backpack',
      description: 'Stylish everyday backpack',
      price: 39.99,
      category: 'Accessories',
      imageUrl: 'https://picsum.photos/seed/bag/400/300',
      stock: 30,
    },
  ];

  await Product.insertMany(products);
  // eslint-disable-next-line no-console
  console.log('Seed complete. Admin user: admin@example.com / admin123');
  await mongoose.disconnect();
}

run().catch((e) => {
  // eslint-disable-next-line no-console
  console.error(e);
  process.exit(1);
});

