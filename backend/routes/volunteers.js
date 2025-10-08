const express = require('express')
const router = express.Router()
const Volunteer = require('../models/Volunteer')

router.post('/', async (req,res)=>{
  const v = new Volunteer(req.body)
  await v.save()
  res.json({ok:true})
})

module.exports = router
