const express = require('express');
const router = express.Router();
const Resource = require('../models/Resource');

// GET all resources
router.get('/', async (req, res) => {
  const list = await Resource.find().sort({ createdAt: -1 });
  res.json(list);
});

// POST a new resource (for admin/volunteer to add new content)
router.post('/', async (req, res) => {
  const r = new Resource(req.body);
  await r.save();
  res.json(r);
});

module.exports = router;