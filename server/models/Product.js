const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  productId: { type: Number, required: true, unique: true }, // 💡 аналог PRODUCT_ID
  name: { type: String, required: true, maxlength: 255 },
  description: { type: String, maxlength: 255 },
  price: { type: mongoose.Schema.Types.Decimal128, required: true },
  storage: { type: Number, required: true },
  categoryId: { type: Number, required: true, ref: 'Category' } // связь по числовому categoryId
}, {
  timestamps: true,
  collection: 'products'
});

module.exports = mongoose.model('Product', productSchema);