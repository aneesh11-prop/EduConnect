const express = require('express')
const router = express.Router()
const Notice = require('../models/Notice')

router.get('/', async (req,res)=>{
  const list = await Notice.find().sort({date:-1})
  res.json(list)
})

router.post('/', async (req,res)=>{
  // Now accepts 'type' and 'link'
  const n = new Notice(req.body)
  await n.save()
  res.json(n)
})

module.exports = router