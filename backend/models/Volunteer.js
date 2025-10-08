const mongoose = require('mongoose')
const schema = new mongoose.Schema({
  name:String,
  phone:String,
  role:String,
  createdAt:{type:Date,default:Date.now}
})
module.exports = mongoose.model('Volunteer', schema)
