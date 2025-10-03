import express from 'express';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import User from './models/users.js';

const app = express();

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/easterEggApp', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// Middleware
app.use(bodyParser.json());
app.use(express.static('public')); // serve static frontend files

// API: get user details
app.get('/api/users/:id', async (req, res) => {
  const userId = req.params.id.toLowerCase();

  try {
    const user = await User.findOne({ userId });
    if (user) return res.json({ userId: req.params.id, title: user.title });

    // digit sum logic for numbers
    if (!isNaN(userId)) {
      const digitSum = userId.split('').map(Number).reduce((a,b)=>a+b,0);
      if (digitSum === 7) return res.json({ userId, title: 'Thala for a reason (digit sum 7)! 🔥' });
    }

    res.json({ userId: req.params.id, title: 'No special title' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// API: add new user
app.post('/api/users', async (req, res) => {
  const { userId, title } = req.body;
  if (!userId || !title) return res.status(400).json({ error: 'Missing fields' });

  try {
    const newUser = new User({ userId: userId.toLowerCase(), title });
    await newUser.save();
    res.json({ message: 'User added successfully', user: newUser });
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ error: 'User already exists' });
    res.status(500).json({ error: 'Server error' });
  }
});
// API: get all users
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find().sort({ userId: 1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});


const PORT = 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
