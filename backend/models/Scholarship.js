const mongoose = require('mongoose')
const schema = new mongoose.Schema({
  title:String,
  description:String,
  link:String,
  createdAt:{type:Date,default:Date.now}
})
module.exports = mongoose.model('Scholarship', schema)
