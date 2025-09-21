const express = require('express')
const router = express.Router()
const { generateDescription, generateStory } = require('../lib/openai')

router.post('/description', async (req, res) => {
  const { name, short } = req.body
  const description = await generateDescription(short || '', name)
  res.json({ description })
})

router.post('/story', async (req, res) => {
  const { notes } = req.body
  const story = await generateStory(notes || '')
  res.json({ story })
})

module.exports = router
