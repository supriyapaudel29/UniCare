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

    mustChangePassword: {
      type: Boolean,
      default: false
    },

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

    accountType: {
      type: String,
      enum: ['superadmin', 'admin', 'user'],
      required: true
    },

    role: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },

    // Department assigned to Department Admin
    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Department',
      default: null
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
