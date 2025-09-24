const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');

router.get('/me', authMiddleware, async (req, res) => {
  // req.user provided by middleware
  const user = req.user;
  // return safe fields
  res.json({
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    created_at: user.created_at
  });
});

module.exports = router;
