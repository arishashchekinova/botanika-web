//server/scripts/seedOredItem.js
require('dotenv').config();
const mongoose = require('mongoose');
const OrderItem = require('../models/OrderItem');
const Order = require('../models/Order');
const Product = require('../models/Product');

const orderItems = [
  { orderItemId: 1, orderId: 1, productId: 1, quantity: 2 },
  { orderItemId: 2, orderId: 1, productId: 3, quantity: 1 },
  { orderItemId: 3, orderId: 2, productId: 5, quantity: 1 },
  { orderItemId: 4, orderId: 2, productId: 8, quantity: 3 },
  { orderItemId: 5, orderId: 3, productId: 6, quantity: 2 },
  { orderItemId: 6, orderId: 4, productId: 9, quantity: 1 },
  { orderItemId: 7, orderId: 5, productId: 2, quantity: 4 },
  { orderItemId: 8, orderId: 6, productId: 14, quantity: 2 },
  { orderItemId: 9, orderId: 6, productId: 7, quantity: 2 },
  { orderItemId: 10, orderId: 7, productId: 15, quantity: 1 }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await OrderItem.deleteMany();

    for (const item of orderItems) {
      await OrderItem.create(item);
    }

    console.log('✅ OrderItems успешно добавлены');
  } catch (err) {
    console.error('❌ Ошибка при заполнении OrderItems:', err);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

seed();
