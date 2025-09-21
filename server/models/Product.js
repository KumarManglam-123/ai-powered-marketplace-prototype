const mongoose = require('mongoose')
const ProductSchema = new mongoose.Schema({
  name: String,
  imageUrl: String,
  short: String,
  description: String,
  story: String,
  createdAt: { type: Date, default: Date.now }
})
module.exports = mongoose.model('Product', ProductSchema)
