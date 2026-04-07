const express = require('express');
const { auth, adminAuth } = require('../middleware/auth');
const User = require('../models/User');
const Payment = require('../models/Payment');
const multer = require('multer');
const bcrypt = require('bcryptjs');
const path = require('path');

const router = express.Router();

router.use(auth);
router.use(adminAuth);

// View all members
router.get('/members', async (req, res) => {
  try {
    const members = await User.find({ role: 'member' });
    res.json(members);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Add member
router.post('/members', async (req, res) => {
  const { username, password, name, email } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hashedPassword, role: 'member', name, email });
    await user.save();
    res.json({ message: 'Member added' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete member
router.delete('/members/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'Member deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Upload QR
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, 'qr.png');
  }
});
const upload = multer({ storage });

router.post('/upload-qr', upload.single('qr'), (req, res) => {
  res.json({ message: 'QR updated' });
});

module.exports = router;