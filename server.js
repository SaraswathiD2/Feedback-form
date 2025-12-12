const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage for feedback
let feedbacks = [];
let idCounter = 1;

// POST /feedback - submit feedback
app.post('/feedback', (req, res) => {
  const { name, email, message } = req.body;

  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const feedback = {
    id: idCounter++,
    name,
    email,
    message,
    timestamp: new Date().toISOString()
  };

  feedbacks.push(feedback);
  res.status(201).json({ success: true, feedback });
});

// GET /feedback - list feedback
app.get('/feedback', (req, res) => {
  res.json(feedbacks);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

