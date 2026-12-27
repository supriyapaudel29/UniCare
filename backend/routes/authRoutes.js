const express = require('express');
const router = express.Router();

const {
  login,
  createAdmin,
  createUser,
  createAdminRole,
  getAdminRoles,
  changePassword
} = require('../controllers/authController');

const {
  createDepartment,
  getDepartments
} = require('../controllers/departmentController');

const { protect } = require('../middleware/authMiddleware');

// Public route: Login
router.post('/login', login);

// Protected route: Change Password
router.put('/change-password', protect, changePassword);

// Protected routes: Account Creation
router.post('/admins', protect, createAdmin);
router.post('/users', protect, createUser);

// Department routes
router.post('/departments', protect, createDepartment);
router.get('/departments', protect, getDepartments);

// Dynamic Admin Role routes
router.post('/admin-roles', protect, createAdminRole);
router.get('/admin-roles', protect, getAdminRoles);

module.exports = router;
