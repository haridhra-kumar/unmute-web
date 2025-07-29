const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const router = express.Router();

console.log('adminLogin.js loaded');

// To generate a bcrypt hash for your .env file, run this in Node.js:
// require('bcryptjs').hash('yourpassword', 10).then(console.log)

// .env should contain:
// ADMIN_EMAIL=your@email.com
// ADMIN_PASSWORD_HASH=your_bcrypt_hash
// JWT_SECRET=your_jwt_secret

// POST /admin-login
router.post('/admin-login', async (req, res) => {
  // TEMP DEBUG: Log the admin email and hash being used
  console.log('ADMIN_EMAIL:', process.env.ADMIN_EMAIL);
  console.log('ADMIN_PASSWORD_HASH:', process.env.ADMIN_PASSWORD_HASH);
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required.' });
  }
  if (email !== process.env.ADMIN_EMAIL) {
    return res.status(401).json({ success: false, message: 'Invalid admin credentials' });
  }
  const valid = await bcrypt.compare(password, process.env.ADMIN_PASSWORD_HASH);
  if (!valid) {
    return res.status(401).json({ success: false, message: 'Invalid admin credentials' });
  }
  const token = jwt.sign({ role: 'admin' }, process.env.JWT_SECRET || 'supersecretkey', { expiresIn: '7d' });
  return res.json({ success: true, token, role: 'admin' });
});

router.get('/admin-login-test', (req, res) => {
  console.log('Test route hit');
  res.send('Admin login test route working');
});

module.exports = router; 