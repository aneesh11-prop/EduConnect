const express = require('express')
const router = express.Router()
const Scholarship = require('../models/Scholarship')

router.get('/', async (req,res)=>{
  const list = await Scholarship.find().sort({createdAt:-1}).limit(50)
  res.json(list)
})

router.post('/', async (req,res)=>{
  const s = new Scholarship(req.body)
  await s.save()
  res.json(s)
})

module.exports = router
