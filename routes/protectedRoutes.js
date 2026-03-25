const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

const router = express.Router();

// Protected route for any authenticated user
router.get('/dashboard', protect, (req, res) => {
  res.status(200).json({
    success: true,
    data: 'Welcome to the protected dashboard!',
    user: req.user,
  });
});

// Protected route only for admins
router.get('/admin', protect, authorize('admin'), (req, res) => {
  res.status(200).json({
    success: true,
    data: 'Welcome to the admin panel. You have elite access!',
    user: req.user,
  });
});

module.exports = router;
