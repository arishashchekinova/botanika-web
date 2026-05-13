//server/scripts/seedProductCharacteristics.js
require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const ProductCharacteristic = require('../models/ProductCharacteristic');

const characteristics = [
  {
    productId: 1,
    material: 'Нержавеющая сталь',
    color: 'Серый',
    mount_type: 'Настенный',
    brush_type: 'Гибкий',
    holder_type: '3/4"',
    spout_type: 'Длинный',
    connection_type: 'Гибкая',
    thread_diameter: '3/4"',
    thread_diameter_in: '1/2"',
    thread_diameter_out: '3/4"',
    turn_angle: '180°',
    mechanism: 'Керамический картридж',
    filter_switch: true,
    installation_type: 'Врезной',
    spout_rotation: 'Есть',
    features: 'Съёмный аэратор',
    surface: 'Матовая'
  },
  {
    productId: 2,
    material: 'Латунь',
    color: 'Хром',
    mount_type: 'Настольный',
    brush_type: 'Статичный',
    holder_type: '1/2"',
    spout_type: 'Короткий',
    connection_type: 'Жёсткая',
    thread_diameter: '1/2"',
    thread_diameter_in: '1/2"',
    thread_diameter_out: '1/2"',
    turn_angle: '90°',
    mechanism: 'Шаровой',
    filter_switch: false,
    installation_type: 'Настенная',
    spout_rotation: 'Нет',
    features: 'Быстрый монтаж',
    surface: 'Глянцевая'
  },
  {
    productId: 3,
    material: 'Пластик',
    color: 'Белый',
    mount_type: 'Потолочный',
    brush_type: 'Гибкий',
    holder_type: '1/2"',
    spout_type: 'Гибкий',
    connection_type: 'Гибкая',
    thread_diameter: '3/8"',
    thread_diameter_in: '3/8"',
    thread_diameter_out: '3/4"',
    turn_angle: '360°',
    mechanism: 'Ручной',
    filter_switch: true,
    installation_type: 'Встраиваемый',
    spout_rotation: 'Есть',
    features: 'Встроенный фильтр',
    surface: 'Шероховатая'
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const products = await Product.find();
    const productMap = new Map(products.map(p => [p.productId, p._id]));

    await ProductCharacteristic.deleteMany();

    for (const c of characteristics) {
      const productMongoId = productMap.get(c.productId);
      if (!productMongoId) {
        console.warn(`⚠️ Товар с productId ${c.productId} не найден`);
        continue;
      }

      await ProductCharacteristic.create({
        ...c,
        product: productMongoId
      });
    }

    console.log('✅ Характеристики товаров добавлены');
  } catch (err) {
    console.error('❌ Ошибка:', err);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

seed();
