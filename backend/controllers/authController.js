const User = require('../models/User');
const AdminRole = require('../models/AdminRole');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Generate JWT token
const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id || 'superadmin',
      accountType: user.accountType,
      role: user.role
    },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );
};

// Return safe user details
const getUserDetails = (user) => ({
  id: user._id,
  fullName: user.fullName,
  email: user.email,
  studentId: user.studentId || null,
  linkedStudent: user.linkedStudent || null,
  accountType: user.accountType,
  role: user.role,
  mustChangePassword: user.mustChangePassword || false
});

// LOGIN
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: 'Please enter email and password.'
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    // Default Super Admin login
    if (
      normalizedEmail === process.env.SUPER_ADMIN_EMAIL?.toLowerCase() &&
      password === process.env.SUPER_ADMIN_PASSWORD
    ) {
      const superAdmin = {
        _id: 'superadmin',
        fullName: 'Super Admin',
        email: normalizedEmail,
        accountType: 'superadmin',
        role: 'superadmin'
      };

      return res.status(200).json({
        message: 'Super Admin login successful!',
        token: generateToken(superAdmin),
        user: getUserDetails(superAdmin)
      });
    }

    const user = await User.findOne({
      email: normalizedEmail
    });

    if (!user) {
      return res.status(401).json({
        message: 'Invalid email or password.'
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: 'Invalid email or password.'
      });
    }

    return res.status(200).json({
      message: 'Login successful!',
      token: generateToken(user),
      user: getUserDetails(user)
    });

  } catch (error) {
    console.error('Login error:', error);

    return res.status(500).json({
      message: 'Server error during login.'
    });
  }
};

// CREATE NEW ADMIN ROLE
const createAdminRole = async (req, res) => {
  try {
    if (req.user?.accountType !== 'superadmin') {
      return res.status(403).json({
        message: 'Only Super Admin can create new roles.'
      });
    }

    const { displayName } = req.body;

    if (!displayName || !displayName.trim()) {
      return res.status(400).json({
        message: 'Please enter a role name.'
      });
    }

    const cleanDisplayName = displayName.trim();

    const normalizedRole = cleanDisplayName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '');

    if (!normalizedRole) {
      return res.status(400).json({
        message: 'Please enter a valid role name.'
      });
    }

    const reservedRoles = [
      'superadmin',
      'rte',
      'ssd',
      'pat',
      'student',
      'parent'
    ];

    if (reservedRoles.includes(normalizedRole)) {
      return res.status(409).json({
        message: 'This role already exists.'
      });
    }

    const existingRole = await AdminRole.findOne({
      role: normalizedRole
    });

    if (existingRole) {
      return res.status(409).json({
        message: 'This role already exists.'
      });
    }

    const newRole = new AdminRole({
      role: normalizedRole,
      displayName: cleanDisplayName,
      createdBy: null
    });

    await newRole.save();

    return res.status(201).json({
      message: 'New Admin role created successfully!',
      role: newRole
    });

  } catch (error) {
    console.error('Create Admin Role error:', error);

    return res.status(500).json({
      message: 'Server error while creating Admin role.'
    });
  }
};

// GET ALL ADMIN ROLES
const getAdminRoles = async (req, res) => {
  try {
    if (req.user?.accountType !== 'superadmin') {
      return res.status(403).json({
        message: 'Only Super Admin can view Admin roles.'
      });
    }

    const builtInRoles = [
      { role: 'rte', displayName: 'RTE' },
      { role: 'ssd', displayName: 'SSD' },
      { role: 'pat', displayName: 'PAT' }
    ];

    const customRoles = await AdminRole.find()
      .select('role displayName')
      .sort({ createdAt: 1 });

    return res.status(200).json({
      roles: [...builtInRoles, ...customRoles]
    });

  } catch (error) {
    console.error('Get Admin Roles error:', error);

    return res.status(500).json({
      message: 'Server error while fetching Admin roles.'
    });
  }
};

// SUPER ADMIN CREATES ADMIN ACCOUNTS
const createAdmin = async (req, res) => {
  try {
    if (req.user?.accountType !== 'superadmin') {
      return res.status(403).json({
        message: 'Only Super Admin can create Admin accounts.'
      });
    }

    const { fullName, email, password, role } = req.body;

    if (!fullName || !email || !password || !role) {
      return res.status(400).json({
        message: 'Please fill in all required fields.'
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: 'Password must be at least 8 characters long.'
      });
    }

    const normalizedRole = role.toLowerCase().trim();

    const builtInRoles = ['rte', 'ssd', 'pat'];

    if (!builtInRoles.includes(normalizedRole)) {
      const customRole = await AdminRole.findOne({
        role: normalizedRole
      });

      if (!customRole) {
        return res.status(400).json({
          message: 'Invalid Admin role.'
        });
      }
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({
      email: normalizedEmail
    });

    if (existingUser) {
      return res.status(409).json({
        message: 'Email already registered.'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newAdmin = new User({
      fullName: fullName.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      mustChangePassword: true,
      accountType: 'admin',
      role: normalizedRole,
      createdBy: null
    });

    await newAdmin.save();

    return res.status(201).json({
      message: 'Admin account created successfully!',
      user: getUserDetails(newAdmin)
    });

  } catch (error) {
    console.error('Create Admin error:', error);

    return res.status(500).json({
      message: 'Server error while creating Admin account.'
    });
  }
};

// SSD ADMIN CREATES STUDENT OR PARENT ACCOUNTS
const createUser = async (req, res) => {
  try {
    if (
      req.user?.accountType !== 'admin' ||
      req.user?.role !== 'ssd'
    ) {
      return res.status(403).json({
        message: 'Only SSD Admin can create User accounts.'
      });
    }

    const { fullName, email, password, role, studentId } = req.body;

    if (!fullName || !email || !password || !role || !studentId) {
      return res.status(400).json({
        message: 'Please fill in all required fields, including Student ID.'
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: 'Password must be at least 8 characters long.'
      });
    }

    if (!['student', 'parent'].includes(role)) {
      return res.status(400).json({
        message: 'Invalid User role.'
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const normalizedStudentId = studentId.trim();

    const existingEmail = await User.findOne({
      email: normalizedEmail
    });

    if (existingEmail) {
      return res.status(409).json({
        message: 'Email already registered.'
      });
    }

    let linkedStudent = null;
    let accountStudentId = normalizedStudentId;

    if (role === 'student') {
      const existingStudent = await User.findOne({
        studentId: normalizedStudentId
      });

      if (existingStudent) {
        return res.status(409).json({
          message: 'Student ID already registered.'
        });
      }
    }

    if (role === 'parent') {
      const student = await User.findOne({
        studentId: normalizedStudentId,
        accountType: 'user',
        role: 'student'
      });

      if (!student) {
        return res.status(404).json({
          message: 'No Student account found with this Student ID.'
        });
      }

      linkedStudent = student._id;
      accountStudentId = undefined;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      fullName: fullName.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      mustChangePassword: true,
      studentId: accountStudentId,
      linkedStudent,
      accountType: 'user',
      role,
      createdBy: req.user.id
    });

    await newUser.save();

    return res.status(201).json({
      message: `${role} account created successfully!`,
      user: getUserDetails(newUser)
    });

  } catch (error) {
    console.error('Create User error:', error);

    return res.status(500).json({
      message: 'Server error while creating User account.'
    });
  }
};

// CHANGE PASSWORD
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        message: 'Please enter your current and new password.'
      });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        message: 'New password must be at least 8 characters long.'
      });
    }

    if (currentPassword === newPassword) {
      return res.status(400).json({
        message: 'New password must be different from current password.'
      });
    }

    // Environment-based Super Admin has no database password field
    if (req.user?.accountType === 'superadmin') {
      return res.status(400).json({
        message: 'Super Admin password is managed through environment settings.'
      });
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: 'User not found.'
      });
    }

    const isMatch = await bcrypt.compare(
      currentPassword,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: 'Current password is incorrect.'
      });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    user.mustChangePassword = false;

    await user.save();

    return res.status(200).json({
      message: 'Password changed successfully!'
    });

  } catch (error) {
    console.error('Change Password error:', error);

    return res.status(500).json({
      message: 'Server error while changing password.'
    });
  }
};

// EXPORT ALL CONTROLLERS
module.exports = {
  login,
  createAdmin,
  createUser,
  createAdminRole,
  getAdminRoles,
  changePassword
};
