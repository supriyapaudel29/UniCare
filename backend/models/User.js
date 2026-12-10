
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true
    },

    // Student ID is only required for student accounts
    studentId: {
      type: String,
      unique: true,
      sparse: true,
      trim: true
    },

    linkedStudent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
   },

    // Main account type
    accountType: {
      type: String,
      enum: ['superadmin', 'admin', 'user'],
      required: true
    },

    // Specific role under Admin or User
    role: {
      type: String,
      enum: ['superadmin', 'rte', 'ssd', 'pat', 'student', 'parent'],
      required: true
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
