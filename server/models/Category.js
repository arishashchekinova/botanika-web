const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  categoryId: { type: Number, required: true, unique: true }, // 💡 Новый ID
  category: { type: String, required: true, maxlength: 255 },
}, {
  timestamps: true,
  collection: 'categories'
});

module.exports = mongoose.model('Category', categorySchema);
