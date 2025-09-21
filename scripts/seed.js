const mongoose = require('mongoose')
const Product = require('../server/models/Product')
require('dotenv').config()

async function run(){
  await mongoose.connect(process.env.MONGODB_URI)
  await Product.deleteMany({})
  await Product.create({ name: 'Handwoven Scarf', imageUrl: 'https://via.placeholder.com/600', description: 'A cozy handwoven scarf.', short: 'Wool, 2m', story: 'Made by Sita in a small village.' })
  await Product.create({ name: 'Ceramic Bowl', imageUrl: 'https://via.placeholder.com/600', description: 'Earthenware bowl, glazed by hand.', short: 'Ceramic, 20cm', story: 'Thrown on a wheel by artisan Ravi.' })
  console.log('Seeded')
  process.exit(0)
}
run()
