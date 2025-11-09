const express = require('express')
const router = express.Router()
const Scholarship = require('../models/Scholarship')

router.get('/', async (req,res)=>{
  // Logic: Only return scholarships where the deadline is greater than the current date (Date.now())
  // OR where the deadline field does not exist ($exists: false).
  const list = await Scholarship.find({
    $or: [
      { deadline: { $gte: new Date() } },
      { deadline: { $exists: false } }
    ]
  }).sort({createdAt:-1}).limit(50)
  
  res.json(list)
})

router.post('/', async (req,res)=>{
  // The post request needs to send the deadline date now
  const s = new Scholarship(req.body) 
  await s.save()
  res.json(s)
})

module.exports = router