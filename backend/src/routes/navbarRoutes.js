const express = require('express');
const router = express.Router();

// Mock data for categories
const categories = [
  'Air Conditioners',
  'Air Coolers',
  'Televisions',
  'Mobiles',
  'Audio',
  'Tablets',
  'Refrigerators',
  'Laptops',
  'Smart Wearables',
  'Small Appliances',
];

// Route to get categories
router.get('/categories', (req, res) => {
  res.json(categories);
});

module.exports = router;