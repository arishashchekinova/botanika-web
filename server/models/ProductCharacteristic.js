const mongoose = require('mongoose');

const productCharacteristicSchema = new mongoose.Schema({
  productId: { type: Number, required: true, ref: 'Product' },
  material: { type: String, maxlength: 255 },
  color: { type: String, maxlength: 255 },
  mount_type: { type: String, maxlength: 255 },
  brush_type: { type: String, maxlength: 255 },
  holder_type: { type: String, maxlength: 255 },
  spout_type: { type: String, maxlength: 255 },
  connection_type: { type: String, maxlength: 255 },
  thread_diameter: { type: String, maxlength: 255 },
  thread_diameter_in: { type: String, maxlength: 255 },
  thread_diameter_out: { type: String, maxlength: 255 },
  turn_angle: { type: String, maxlength: 255 },
  mechanism: { type: String, maxlength: 255 },
  filter_switch: { type: Boolean },
  installation_type: { type: String, maxlength: 255 },
  spout_rotation: { type: String, maxlength: 255 },
  features: { type: String, maxlength: 255 },
  surface: { type: String, maxlength: 255 }
}, {
  timestamps: true,
  collection: 'product_characteristics'
});

module.exports = mongoose.model('ProductCharacteristic', productCharacteristicSchema);
