const Reservation = require('../models/Reservation');
const Book = require('../models/Book');
const User = require('../models/User');
const logActivity = require('../utils/activityLogger');

// @route   POST /api/reservations/reserve
// @desc    Reserve a book
// @access  Private
exports.reserveBook = async (req, res) => {
  try {
    const { bookId } = req.body;
    const userId = req.user.id;

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ success: false, message: 'Book not found' });
    }

    const existingReservation = await Reservation.findOne({
      user: userId,
      book: bookId,
      status: 'Active',
    });

    if (existingReservation) {
      return res.status(400).json({ success: false, message: 'You have already reserved this book' });
    }

    const reservationCount = await Reservation.countDocuments({
      book: bookId,
      status: 'Active',
    });

    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 30);

    const reservation = await Reservation.create({
      user: userId,
      book: bookId,
      position: reservationCount + 1,
      expiryDate,
    });

    book.reservedCopies += 1;
    if (book.availableCopies === 0) {
      book.status = 'Reserved';
    }
    await book.save();

    await logActivity(userId, 'RESERVE', bookId, { action: 'Book reserved', position: reservationCount + 1 }, req);

    res.status(201).json({ success: true, data: reservation });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   DELETE /api/reservations/:id
// @desc    Cancel reservation
// @access  Private
exports.cancelReservation = async (req, res) => {
  try {
    const reservationId = req.params.id;
    const userId = req.user.id;

    const reservation = await Reservation.findById(reservationId);
    if (!reservation) {
      return res.status(404).json({ success: false, message: 'Reservation not found' });
    }

    if (reservation.user.toString() !== userId) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    reservation.status = 'Cancelled';
    await reservation.save();

    const book = await Book.findById(reservation.book);
    book.reservedCopies -= 1;
    if (book.reservedCopies === 0 && book.availableCopies > 0) {
      book.status = 'Available';
    }
    await book.save();

    await logActivity(userId, 'CANCEL_RESERVE', reservation.book, { action: 'Reservation cancelled' }, req);

    res.status(200).json({ success: true, message: 'Reservation cancelled' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   GET /api/reservations/user
// @desc    Get user reservations
// @access  Private
exports.getUserReservations = async (req, res) => {
  try {
    const userId = req.user.id;
    const reservations = await Reservation.find({ user: userId, status: 'Active' })
      .populate('book')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: reservations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   GET /api/reservations/book/:bookId
// @desc    Get reservations for a book (Admin only)
// @access  Private/Admin
exports.getBookReservations = async (req, res) => {
  try {
    const { bookId } = req.params;
    const reservations = await Reservation.find({ book: bookId, status: 'Active' })
      .populate('user')
      .sort({ position: 1 });

    res.status(200).json({ success: true, data: reservations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
