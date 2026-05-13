const express = require('express');
const router = express.Router();
const ProductCharacteristic = require('../models/ProductCharacteristic');

// Получить все характеристики
router.get('/', async (req, res) => {
  try {
    const characteristics = await ProductCharacteristic.find();
    res.json(characteristics);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Получить по ID
router.get('/:id', async (req, res) => {
  try {
    const characteristic = await ProductCharacteristic.findById(req.params.id);
    if (!characteristic) return res.status(404).json({ error: 'Not found' });
    res.json(characteristic);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Создать характеристику
router.post('/', async (req, res) => {
  try {
    const characteristic = await ProductCharacteristic.create(req.body);
    res.status(201).json(characteristic);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Обновить
router.put('/:id', async (req, res) => {
  try {
    const updated = await ProductCharacteristic.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: 'Not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Удалить
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await ProductCharacteristic.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
