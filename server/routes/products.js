const express = require('express')
const router = express.Router()
const multer = require('multer')
const Product = require('../models/Product')
const cloudinary = require('cloudinary').v2
const { generateDescription, generateStory } = require('../lib/openai')

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
})

const upload = multer({ storage: multer.memoryStorage() })

router.get('/', async (req, res) => {
  const prods = await Product.find().sort({ createdAt: -1 }).limit(50)
  res.json(prods)
})

router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { name, short } = req.body
    let imageUrl = ''
    if (req.file) {
      const base64 = req.file.buffer.toString('base64')
      const dataUri = 'data:' + req.file.mimetype + ';base64,' + base64
      const resp = await cloudinary.uploader.upload(dataUri, { folder: 'ai-market' })
      imageUrl = resp.secure_url
    }

    const description = await generateDescription(short || '', name)
    const story = await generateStory(`Artisan for ${name}: ${short || 'No notes'}`)

    const product = new Product({ name, imageUrl, short, description, story })
    await product.save()
    res.json(product)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Upload failed' })
  }
})

module.exports = router
