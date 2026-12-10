const express = require('express');
const router = express.Router();

const {
  login,
  createAdmin,
  createUser
} = require('../controllers/authController');

const { protect } = require('../middleware/authMiddleware');

// Public route: Login
router.post('/login', login);

// Protected routes: Account creation
router.post('/admins', protect, createAdmin);
router.post('/users', protect, createUser);

module.exports = router;