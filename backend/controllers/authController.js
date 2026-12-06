
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Student Signup
const signup = async (req, res) => {
  try {
    const { fullName, email, password, studentId } = req.body;

    if (!fullName || !email || !password || !studentId) {
      return res.status(400).json({
        message: 'Please fill in all required fields.'
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    // Check existing email
    const existingEmail = await User.findOne({
      email: normalizedEmail
    });

    if (existingEmail) {
      return res.status(409).json({
        message: 'Email already registered.'
      });
    }

    // Check existing student ID
    const existingStudent = await User.findOne({ studentId });

    if (existingStudent) {
      return res.status(409).json({
        message: 'Student ID already registered.'
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create student
    const newUser = new User({
      fullName,
      email: normalizedEmail,
      password: hashedPassword,
      studentId,
      role: 'student'
    });

    await newUser.save();

    res.status(201).json({
      message: 'Student registered successfully!',
      user: {
        id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
        studentId: newUser.studentId,
        role: newUser.role
      }
    });

  } catch (error) {
    console.error('Signup error:', error);

    res.status(500).json({
      message: 'Server error during registration.'
    });
  }
};


// Student Login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: 'Please enter email and password.'
      });
    }

    // Find student
    const user = await User.findOne({
      email: email.toLowerCase().trim()
    });

    if (!user) {
      return res.status(401).json({
        message: 'Invalid email or password.'
      });
    }

    // Verify password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: 'Invalid email or password.'
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.status(200).json({
      message: 'Login successful!',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        studentId: user.studentId,
        role: user.role
      }
    });

  } catch (error) {
    console.error('Login error:', error);

    res.status(500).json({
      message: 'Server error during login.'
    });
  }
};

module.exports = { signup, login };
