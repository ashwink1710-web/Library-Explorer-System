const Borrowing = require('../models/Borrowing');
const Reservation = require('../models/Reservation');
const Book = require('../models/Book');
const User = require('../models/User');
const logActivity = require('../utils/activityLogger');

// @route   POST /api/borrowing/borrow
// @desc    Borrow a book
// @access  Private
exports.borrowBook = async (req, res) => {
  try {
    const { bookId, days } = req.body;
    const userId = req.user.id;

    // Validate borrowing duration (7, 14, 21, or 30 days)
    const allowedDays = [7, 14, 21, 30];
    const borrowDays = allowedDays.includes(days) ? days : 14;

    const user = await User.findById(userId);
    const book = await Book.findById(bookId);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (!book) {
      return res.status(404).json({ success: false, message: 'Book not found' });
    }

    if (user.activeBorrowings >= user.borrowingLimit) {
      return res.status(400).json({ success: false, message: 'Borrowing limit reached' });
    }

    if (book.availableCopies <= 0) {
      return res.status(400).json({ success: false, message: 'Book not available for borrowing' });
    }

    const existingBorrowing = await Borrowing.findOne({
      user: userId,
      book: bookId,
      status: 'Active',
    });

    if (existingBorrowing) {
      return res.status(400).json({ success: false, message: 'You have already borrowed this book' });
    }

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + borrowDays);

    const borrowing = await Borrowing.create({
      user: userId,
      book: bookId,
      dueDate,
      borrowDays,
    });

    book.availableCopies -= 1;
    book.borrowedCopies += 1;
    book.borrowCount += 1;
    if (book.availableCopies > 0) {
      book.status = 'Borrowed';
    }
    await book.save();

    user.activeBorrowings += 1;
    user.totalBorrowed += 1;
    await user.save();

    await logActivity(userId, 'BORROW', bookId, { action: 'Book borrowed' }, req);

    res.status(201).json({ success: true, data: borrowing });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   POST /api/borrowing/return
// @desc    Return a book with rating and feedback
// @access  Private
exports.returnBook = async (req, res) => {
  try {
    const { borrowingId, rating, feedback } = req.body;
    const userId = req.user.id;

    const borrowing = await Borrowing.findById(borrowingId);
    if (!borrowing) {
      return res.status(404).json({ success: false, message: 'Borrowing record not found' });
    }

    if (borrowing.user.toString() !== userId) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    borrowing.returnDate = new Date();
    borrowing.status = 'Returned';

    // Add rating and feedback
    if (rating && rating >= 1 && rating <= 5) {
      borrowing.rating = rating;
    }
    if (feedback) {
      borrowing.feedback = feedback.trim();
    }

    const daysOverdue = Math.max(0, Math.floor((borrowing.returnDate - borrowing.dueDate) / (1000 * 60 * 60 * 24)));
    const finePerDay = 10;
    borrowing.fine = daysOverdue * finePerDay;

    await borrowing.save();

    // Update book's average rating
    const book = await Book.findById(borrowing.book);
    if (rating) {
      const allRatings = await Borrowing.find({ book: borrowing.book, rating: { $exists: true, $ne: null } });
      const avgRating = allRatings.reduce((sum, b) => sum + b.rating, 0) / allRatings.length;
      book.rating = Math.round(avgRating * 10) / 10;
    }
    book.availableCopies += 1;
    book.borrowedCopies -= 1;
    if (book.availableCopies > 0) {
      book.status = 'Available';
    }
    await book.save();

    const user = await User.findById(userId);
    user.activeBorrowings -= 1;
    if (borrowing.fine > 0) {
      user.totalFines += borrowing.fine;
    }
    await user.save();

    await logActivity(userId, 'RETURN', borrowing.book, { action: 'Book returned', fine: borrowing.fine }, req);

    res.status(200).json({ success: true, data: borrowing });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   GET /api/borrowing/history
// @desc    Get user borrowing history
// @access  Private
exports.getBorrowingHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const borrowings = await Borrowing.find({ user: userId })
      .populate('book')
      .sort({ borrowDate: -1 });

    res.status(200).json({ success: true, data: borrowings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   GET /api/borrowing/active
// @desc    Get active borrowings for user
// @access  Private
exports.getActiveBorrowings = async (req, res) => {
  try {
    const userId = req.user.id;
    const borrowings = await Borrowing.find({ user: userId, status: 'Active' })
      .populate('book')
      .sort({ dueDate: 1 });

    res.status(200).json({ success: true, data: borrowings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   POST /api/borrowing/renew
// @desc    Renew borrowed book
// @access  Private
exports.renewBorrowing = async (req, res) => {
  try {
    const { borrowingId } = req.body;
    const userId = req.user.id;

    const borrowing = await Borrowing.findById(borrowingId);
    if (!borrowing) {
      return res.status(404).json({ success: false, message: 'Borrowing record not found' });
    }

    if (borrowing.user.toString() !== userId) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    if (borrowing.renewalCount >= borrowing.renewalLimit) {
      return res.status(400).json({ success: false, message: 'Renewal limit exceeded' });
    }

    const newDueDate = new Date(borrowing.dueDate);
    newDueDate.setDate(newDueDate.getDate() + 14);

    borrowing.dueDate = newDueDate;
    borrowing.renewalCount += 1;
    await borrowing.save();

    res.status(200).json({ success: true, data: borrowing });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
