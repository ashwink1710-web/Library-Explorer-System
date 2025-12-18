const mongoose = require('mongoose');

const activityLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    action: {
      type: String,
      enum: ['LOGIN', 'LOGOUT', 'BORROW', 'RETURN', 'RESERVE', 'CANCEL_RESERVE', 'CREATE_BOOK', 'UPDATE_BOOK', 'DELETE_BOOK', 'CREATE_USER', 'UPDATE_USER', 'DELETE_USER'],
      required: true,
    },
    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Book',
    },
    details: mongoose.Schema.Types.Mixed,
    ipAddress: String,
    userAgent: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model('ActivityLog', activityLogSchema);
