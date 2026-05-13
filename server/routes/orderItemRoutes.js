const express = require('express');
const router = express.Router();
const OrderItem = require('../models/OrderItem');

// Получить все записи
router.get('/', async (req, res) => {
  try {
    const items = await OrderItem.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Получить по ID
router.get('/:id', async (req, res) => {
  try {
    const item = await OrderItem.findOne({ orderItemId: req.params.id });
    if (!item) return res.status(404).json({ error: 'OrderItem not found' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Создать запись
router.post('/', async (req, res) => {
  try {
    const item = await OrderItem.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Обновить запись
router.put('/:id', async (req, res) => {
  try {
    const item = await OrderItem.findOneAndUpdate({ orderItemId: req.params.id }, req.body, { new: true });
    if (!item) return res.status(404).json({ error: 'OrderItem not found' });
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Удалить запись
router.delete('/:id', async (req, res) => {
  try {
    const item = await OrderItem.findOneAndDelete({ orderItemId: req.params.id });
    if (!item) return res.status(404).json({ error: 'OrderItem not found' });
    res.json({ message: 'OrderItem deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
