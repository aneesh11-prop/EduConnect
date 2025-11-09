const mongoose = require('mongoose')
const schema = new mongoose.Schema({
  title:String,
  body:String,
  date: {type:Date, default:Date.now},
  type: {type:String, default:'general'},
  // New field added
  link: String 
})
module.exports = mongoose.model('Notice', schema)