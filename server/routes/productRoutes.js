const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Category = require('../models/Category');
const ProductCharacteristic = require('../models/ProductCharacteristic');

// Получить все продукты
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/products/full
router.get('/full', async (req, res) => {
  try {
    const Product = require('../models/Product');
    const ProductCharacteristic = require('../models/ProductCharacteristic');
    const Category = require('../models/Category');

    const products = await Product.find();
    const enriched = await Promise.all(products.map(async (product) => {
      const characteristic = await ProductCharacteristic.findOne({ productId: product.productId });
      const category = await Category.findOne({ categoryId: product.categoryId });

      return {
        ...product.toObject(),
        characteristic,
        category,
      };
    }));

    res.json(enriched);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Получить продукт по ID
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findOne({ productId: req.params.id });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Создать продукт
router.post('/', async (req, res) => {
  try {
    const { productId, name, description, price, storage, categoryId } = req.body;

    // Проверяем, существует ли категория
    const category = await Category.findOne({ categoryId });
    if (!category) {
      return res.status(400).json({ error: 'Invalid categoryId: category not found' });
    }

    const product = await Product.create({ productId, name, description, price, storage, categoryId });
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Обновить продукт
router.put('/:id', async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate({ productId: req.params.id }, req.body, { new: true });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Удалить продукт
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({ productId: req.params.id });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
