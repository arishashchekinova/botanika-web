// server/scripts/clearDatabase.js
require('dotenv').config();
const mongoose = require('mongoose');

const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');
const ProductCharacteristic = require('../models/ProductCharacteristic');
const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');

async function clearDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Promise.all([
      User.deleteMany(),
      Category.deleteMany(),
      Product.deleteMany(),
      ProductCharacteristic.deleteMany(),
      Order.deleteMany(),
      OrderItem.deleteMany()
    ]);

    console.log('🧹 Все данные в базе удалены');
  } catch (err) {
    console.error('❌ Ошибка при очистке базы данных:', err);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

clearDatabase();
