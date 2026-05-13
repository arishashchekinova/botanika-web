const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  orderItemId: { type: Number, required: true, unique: true }, // Уникальный идентификатор
  orderId:     { type: Number, required: true },               // ID заказа (связан с orderId из Order)
  productId:   { type: Number, required: true },               // ID продукта (связан с productId из Product)
  quantity:    { type: Number, required: true }
}, {
  timestamps: true,
  collection: 'order_items'
});

module.exports = mongoose.model('OrderItem', orderItemSchema);