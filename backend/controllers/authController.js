
const User = require('../models/User');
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
  role: user.role
});

// Login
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

    // Find normal account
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

// Super Admin creates Admin accounts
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

    if (!['rte', 'ssd', 'pat'].includes(role)) {
      return res.status(400).json({
        message: 'Invalid Admin role.'
      });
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
      fullName,
      email: normalizedEmail,
      password: hashedPassword,
      accountType: 'admin',
      role,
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

// SSD Admin creates Student or Parent accounts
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

    if (!['student', 'parent'].includes(role)) {
      return res.status(400).json({
        message: 'Invalid User role.'
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const normalizedStudentId = studentId.trim();

    // Check duplicate email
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

    // Student account creation
    if (role === 'student') {
      const existingStudent = await User.findOne({
        studentId: normalizedStudentId
      });

      if (existingStudent) {
        return res.status(409).json({
          message: 'Student ID already registered.'
        });
      }

      accountStudentId = normalizedStudentId;
    }

    // Parent account creation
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

      // Parent does not get a duplicate Student ID
      accountStudentId = undefined;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      fullName,
      email: normalizedEmail,
      password: hashedPassword,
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

module.exports = {
  login,
  createAdmin,
  createUser
};
