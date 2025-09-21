require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const productsRoutes = require('./routes/products')
const generateRoutes = require('./routes/generate')

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api/products', productsRoutes)
app.use('/api/generate', generateRoutes)

const PORT = process.env.PORT || 4000
mongoose.connect(process.env.MONGODB_URI)
  .then(()=> { app.listen(PORT, ()=> console.log('Server running on', PORT)) })
  .catch(err=> console.error(err))
