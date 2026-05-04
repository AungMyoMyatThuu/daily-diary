const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// Database ချိတ်ဆက်ခြင်း
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Database Connected!"))
  .catch(err => console.log(err));

// Data Model သတ်မှတ်ခြင်း (နေ့စဥ်မှတ်တမ်းအတွက်)
const DiarySchema = new mongoose.Schema({
  content: String,
  date: { type: Date, default: Date.now }
});
const Diary = mongoose.model('Diary', DiarySchema);

// စာသိမ်းရန် API (POST)
app.post('/add', async (req, res) => {
  const newEntry = new Diary({ content: req.body.content });
  await newEntry.save();
  res.json({ message: "Saved Successfully!" });
});

// စာပြန်ဖတ်ရန် API (GET)
app.get('/entries', async (req, res) => {
  const entries = await Diary.find().sort({ date: -1 });
  res.json(entries);
});

app.listen(5000, () => console.log("Server running on port 5000"));