const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  link: { type: String, required: true }, // URL to the PDF or Video
  type: { type: String, enum: ['pdf', 'video'], default: 'pdf' }, // Category
  topic: String, // e.g., 'Math', 'Science', 'History'
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Resource', schema);