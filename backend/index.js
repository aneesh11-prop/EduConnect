const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const scholarshipRoutes = require('./routes/scholarships')
const noticeRoutes = require('./routes/notices')
const resourceRoutes = require('./routes/resources')

const app = express()
app.use(cors())
app.use(express.json())

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/educonnect')
  .then(()=>console.log('MongoDB connected'))
  .catch(err=>console.log(err))

// Existing routes
app.use('/api/scholarships', scholarshipRoutes)
app.use('/api/notices', noticeRoutes)
app.use('/api/resources', resourceRoutes)

app.listen(3000, ()=>console.log('Server is running on port 3000'))
