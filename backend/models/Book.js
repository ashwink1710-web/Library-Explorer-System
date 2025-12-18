const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a book title'],
      trim: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Author',
      required: true,
    },
    genre: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Genre',
      required: true,
    },
    isbn: {
      type: String,
      unique: true,
      sparse: true,
    },
    description: String,
    edition: String,
    publisher: String,
    publicationYear: Number,
    pages: Number,
    coverImage: String,
    totalCopies: {
      type: Number,
      default: 1,
    },
    availableCopies: {
      type: Number,
      default: 1,
    },
    borrowedCopies: {
      type: Number,
      default: 0,
    },
    reservedCopies: {
      type: Number,
      default: 0,
    },
    rating: {
      type: Number,
      default: 0,
    },
    views: {
      type: Number,
      default: 0,
    },
    borrowCount: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['Available', 'Borrowed', 'Reserved'],
      default: 'Available',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Book', bookSchema);
