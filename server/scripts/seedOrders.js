//server/scripts/seedOrders.js
require('dotenv').config();
const mongoose = require('mongoose');
const Order = require('../models/Order');
const User = require('../models/User');

const orders = [
  { orderId: 1, userId: 1, orderDate: new Date('2024-10-01T10:00:00'), status: 'pending' },
  { orderId: 2, userId: 2, orderDate: new Date('2024-10-02T12:30:00'), status: 'confirmed' },
  { orderId: 3, userId: 3, orderDate: new Date('2024-10-03T09:45:00'), status: 'shipped' },
  { orderId: 4, userId: 4, orderDate: new Date('2024-10-04T14:20:00'), status: 'completed' },
  { orderId: 5, userId: 1, orderDate: new Date('2024-10-05T08:15:00'), status: 'cancelled' },
  { orderId: 6, userId: 2, orderDate: new Date('2024-10-06T16:40:00'), status: 'pending' },
  { orderId: 7, userId: 3, orderDate: new Date('2024-10-07T13:10:00'), status: 'confirmed' }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const users = await User.find();
    const userMap = new Map(users.map(u => [u.userId, u._id]));
    const userIdMap = new Map(users.map(u => [u.email, u.userId])); // если userId в схеме есть

    await Order.deleteMany();

    for (const o of orders) {
      const userMongoId = userMap.get(o.userId);
      if (!userMongoId) {
        console.warn(`⚠️ Пропущен заказ ${o.orderId} — пользователь с ID ${o.userId} не найден`);
        continue;
      }

      await Order.create({
        orderId: o.orderId,
        userId: o.userId,
        user: userMongoId,
        order_date: o.orderDate,
        status: o.status
      });
    }

    console.log('✅ Заказы успешно добавлены');
  } catch (err) {
    console.error('❌ Ошибка при заполнении заказов:', err);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

seed();
