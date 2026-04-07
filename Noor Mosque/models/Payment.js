const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  months: { type: Number, required: true },
  date: { type: Date, default: Date.now },
  proof: String, // path to uploaded file
  status: { type: String, enum: ['pending', 'approved'], default: 'pending' }
});

module.exports = mongoose.model('Payment', paymentSchema);