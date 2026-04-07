const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const app = express();

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/noor_mosque', { useNewUrlParser: true, useUnifiedTopology: true });

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/auth', require('./routes/auth'));
app.use('/admin', require('./routes/admin'));
app.use('/member', require('./routes/member'));

// Dashboard routes
app.get('/admin/dashboard', (req, res) => res.render('admin-dashboard'));
app.get('/member/dashboard', (req, res) => res.render('member-dashboard'));

// Root route - Login page
app.get('/', (req, res) => {
  res.render('login');
});

// Seed admin user
const User = require('./models/User');
const bcrypt = require('bcryptjs');
async function seedAdmin() {
  const adminExists = await User.findOne({ role: 'admin' });
  if (!adminExists) {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await User.create({ username: 'admin', password: hashedPassword, role: 'admin', name: 'Admin', email: 'admin@mosque.com' });
    console.log('Admin user created');
  }
}
seedAdmin();

app.listen(3000, () => console.log('Server running on port 3000'));