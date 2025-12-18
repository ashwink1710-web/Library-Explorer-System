const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Book',
      required: true,
    },
    reservationDate: {
      type: Date,
      default: Date.now,
    },
    expiryDate: Date,
    position: Number,
    status: {
      type: String,
      enum: ['Active', 'Cancelled', 'Fulfilled'],
      default: 'Active',
    },
    notes: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Reservation', reservationSchema);
