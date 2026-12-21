const mongoose = require('mongoose');

const adminRoleSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    displayName: {
      type: String,
      required: true,
      trim: true
    },

    createdBy: {
      type: String,
      default: 'superadmin'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('AdminRole', adminRoleSchema);
