const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const connect = require('./config/db')
const scholarships = require('./routes/scholarships')
const notices = require('./routes/notices')
const volunteers = require('./routes/volunteers')

const app = express()
app.use(cors())
app.use(bodyParser.json())

app.use('/api/scholarships', scholarships)
app.use('/api/notices', notices)
app.use('/api/volunteers', volunteers)

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/educonnect'
connect(MONGO_URI).then(()=>{
  app.listen(process.env.PORT||4000, ()=> console.log('Server running on 4000'))
}).catch(e=>{console.error('DB connect failed',e)})
