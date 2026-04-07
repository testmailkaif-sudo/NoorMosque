const express = require('express');
const { auth } = require('../middleware/auth');
const Payment = require('../models/Payment');
const multer = require('multer');
const path = require('path');

const router = express.Router();

router.use(auth);

// Membership page
router.get('/membership', (req, res) => {
  res.render('membership');
});

// Submit membership
router.post('/membership', async (req, res) => {
  const { amount, months } = req.body;
  res.render('payment', { amount, months });
});

// Upload proof
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

router.post('/upload-proof', upload.single('proof'), async (req, res) => {
  const { amount, months } = req.body;
  const payment = new Payment({
    userId: req.user.id,
    amount,
    months,
    proof: req.file.path
  });
  await payment.save();
  res.render('acknowledgment');
});

// Payment history
router.get('/history', async (req, res) => {
  const payments = await Payment.find({ userId: req.user.id });
  res.render('history', { payments });
});

// Custom history
router.post('/history', async (req, res) => {
  const { from, to } = req.body;
  const payments = await Payment.find({
    userId: req.user.id,
    date: { $gte: new Date(from), $lte: new Date(to) }
  });
  res.render('history', { payments });
});

module.exports = router;