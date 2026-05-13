//server/scripts/seedUser.js
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const dotenv = require('dotenv');
dotenv.config(); 
const User = require('../models/User');

const users = [
  { userId: 1, username: 'admin', email: 'admin@example.com', password: 'admin123', role: 'admin' },
  { userId: 2, username: 'john_doe', email: 'john@example.com', password: 'john123', role: 'user' },
  { userId: 3, username: 'jane_doe', email: 'jane@example.com', password: 'jane123', role: 'user' },
  { userId: 4, username: 'builder_bob', email: 'bob@example.com', password: 'bob123', role: 'user' }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI); // теперь MONGO_URI определена
    await User.deleteMany();

    for (const user of users) {
      const hashedPassword = await bcrypt.hash(user.password, 10);
      await User.create({ ...user, password: hashedPassword });
    }

    console.log('✅ Пользователи успешно загружены');
    mongoose.disconnect();
  } catch (err) {
    console.error('❌ Ошибка при заполнении пользователей:', err);
    process.exit(1);
  }
}

seed();
