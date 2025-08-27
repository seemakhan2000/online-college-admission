
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { signup, login } = require('../controllers/authControllers');


router.post('/signup', signup);


router.post('/login', login);


router.get('/verify', (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'No token provided' });

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) return res.status(401).json({ message: 'Invalid or expired token' });
      res.json({ valid: true, decoded });
    });
  } catch {
    res.status(401).json({ message: 'Token verification failed' });
  }
});

module.exports = router;
