const mongoose = require('mongoose')
const schema = new mongoose.Schema({
  title:String,
  body:String,
  date: Date
})
module.exports = mongoose.model('Notice', schema)
