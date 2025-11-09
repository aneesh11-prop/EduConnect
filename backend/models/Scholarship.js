const mongoose = require('mongoose')
const schema = new mongoose.Schema({
  title:String,
  description:String,
  link:String,
  type: {type:String, default:'private'}, 
  // Deadline field is kept for filtering
  deadline: {type: Date, required: false}, 
  createdAt:{type:Date,default:Date.now}
})
module.exports = mongoose.model('Scholarship', schema)