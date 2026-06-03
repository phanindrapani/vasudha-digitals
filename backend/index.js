const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get('/api/categories', (req, res) => {
  const categories = [
    'Mobiles', 'Laptops', 'Televisions', 
    'Kitchen Appliances', 'Audio & Video', 'Cameras'
  ];
  res.json(categories);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});