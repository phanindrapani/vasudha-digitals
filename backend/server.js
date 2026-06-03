const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 5000;

// In-memory store for verified phone numbers (replace with a database in production)
const verifiedNumbers = new Set();

app.use(cors());
app.use(bodyParser.json());

app.post('/api/send-otp', (req, res) => {
  const { phoneNumber } = req.body;

  if (!phoneNumber) {
    return res.status(400).json({ error: 'Phone number is required' });
  }
  
  if (verifiedNumbers.has(phoneNumber)) {
    return res.status(409).json({ error: 'This phone number is already registered.' });
  }

  // Generate a random 4-digit verification code
  const verificationCode = Math.floor(1000 + Math.random() * 9000);

  // Log the code to the server terminal for development/testing
  if (process.env.NODE_ENV !== 'production') {
    console.log(`[AUTH] OTP for ${phoneNumber}: ${verificationCode}`);
  }

  res.json({ message: 'Verification code sent successfully to ' + phoneNumber });
});

app.post('/api/verify-otp', (req, res) => {
  const { phoneNumber, otp } = req.body;

  if (!phoneNumber || !otp) {
    return res.status(400).json({ error: 'Phone number and OTP are required' });
  }

  // Simulate OTP verification (in a real app, compare with stored OTP)
  verifiedNumbers.add(phoneNumber); // Mark as verified
  res.json({ message: 'Phone number verified successfully!' });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));