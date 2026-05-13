require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('../models/Category');

const seedCategories = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Category.deleteMany();
    await Category.insertMany([
      { categoryId: 1, category: 'Горячие блюда' },
      { categoryId: 2, category: 'Первые блюда' },
      { categoryId: 3, category: 'Салаты' },
      { categoryId: 4, category: 'Десерты' }
    ]);
    console.log('✅ Категории загружены');
  } catch (err) {
    console.error('❌ Ошибка при заполнении:', err);
  } finally {
    await mongoose.disconnect();
  }
};

seedCategories();