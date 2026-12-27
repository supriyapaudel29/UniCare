const mongoose = require('mongoose');

const adminRoleSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },

    displayName: {
      type: String,
      required: true,
      trim: true
    },

    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Department',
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

// Same department ma duplicate role huna didaina.
// Different departments ma same role name allowed huncha.
adminRoleSchema.index(
  { department: 1, role: 1 },
  { unique: true }
);

module.exports = mongoose.model('AdminRole', adminRoleSchema);
