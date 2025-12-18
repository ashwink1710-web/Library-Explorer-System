const User = require('../models/User');
const Book = require('../models/Book');
const Borrowing = require('../models/Borrowing');
const Reservation = require('../models/Reservation');
const ActivityLog = require('../models/ActivityLog');

// @route   GET /api/admin/dashboard/stats
// @desc    Get dashboard statistics
// @access  Private/Admin
exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalBooks = await Book.countDocuments({ isActive: true });
    const totalBorrowed = await Borrowing.countDocuments({ status: 'Active' });
    const totalReserved = await Reservation.countDocuments({ status: 'Active' });

    const mostBorrowedBooks = await Book.find()
      .sort({ borrowCount: -1 })
      .limit(10)
      .populate('author')
      .populate('genre');

    const recentActivities = await ActivityLog.find()
      .sort({ createdAt: -1 })
      .limit(20)
      .populate('user')
      .populate('book');

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalBooks,
        totalBorrowed,
        totalReserved,
        availableBooks: await Book.countDocuments({ availableCopies: { $gt: 0 } }),
      },
      mostBorrowedBooks,
      recentActivities,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   GET /api/admin/users/statistics
// @desc    Get user statistics
// @access  Private/Admin
exports.getUserStatistics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const activeUsers = await User.countDocuments({ isActive: true });
    const adminUsers = await User.countDocuments({ role: 'admin' });

    const topBorrowers = await Borrowing.aggregate([
      { $match: { status: 'Returned' } },
      { $group: { _id: '$user', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
      { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'userInfo' } },
    ]);

    const usersWithOverdueBorrowings = await Borrowing.aggregate([
      {
        $match: {
          status: 'Active',
          dueDate: { $lt: new Date() },
        },
      },
      { $group: { _id: '$user', overdueCount: { $sum: 1 } } },
      { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'userInfo' } },
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        activeUsers,
        adminUsers,
        topBorrowers,
        usersWithOverdueBorrowings,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   GET /api/admin/books/statistics
// @desc    Get book statistics
// @access  Private/Admin
exports.getBookStatistics = async (req, res) => {
  try {
    const totalBooks = await Book.countDocuments({ isActive: true });
    const availableBooks = await Book.countDocuments({ availableCopies: { $gt: 0 } });
    const borrowedBooks = await Borrowing.countDocuments({ status: 'Active' });
    const reservedBooks = await Reservation.countDocuments({ status: 'Active' });

    const genreStats = await Book.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$genre', count: { $sum: 1 } } },
      { $lookup: { from: 'genres', localField: '_id', foreignField: '_id', as: 'genreInfo' } },
    ]);

    const authorStats = await Book.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$author', count: { $sum: 1 } } },
      { $lookup: { from: 'authors', localField: '_id', foreignField: '_id', as: 'authorInfo' } },
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalBooks,
        availableBooks,
        borrowedBooks,
        reservedBooks,
        genreStats,
        authorStats,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   GET /api/admin/activity-logs
// @desc    Get activity logs
// @access  Private/Admin
exports.getActivityLogs = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const skip = (page - 1) * limit;

    const logs = await ActivityLog.find()
      .populate('user', 'name email')
      .populate('book', 'title')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await ActivityLog.countDocuments();

    res.status(200).json({
      success: true,
      data: logs,
      pagination: {
        current: page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   GET /api/admin/monthly-report
// @desc    Generate monthly report
// @access  Private/Admin
exports.getMonthlyReport = async (req, res) => {
  try {
    const month = req.query.month || new Date().getMonth() + 1;
    const year = req.query.year || new Date().getFullYear();

    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);

    const borrowings = await Borrowing.countDocuments({
      borrowDate: { $gte: startDate, $lte: endDate },
    });

    const returns = await Borrowing.countDocuments({
      returnDate: { $gte: startDate, $lte: endDate },
    });

    const newUsers = await User.countDocuments({
      createdAt: { $gte: startDate, $lte: endDate },
    });

    const newBooks = await Book.countDocuments({
      createdAt: { $gte: startDate, $lte: endDate },
    });

    const totalFines = await Borrowing.aggregate([
      {
        $match: {
          returnDate: { $gte: startDate, $lte: endDate },
          fine: { $gt: 0 },
        },
      },
      { $group: { _id: null, total: { $sum: '$fine' } } },
    ]);

    res.status(200).json({
      success: true,
      report: {
        month,
        year,
        borrowings,
        returns,
        newUsers,
        newBooks,
        totalFines: totalFines.length > 0 ? totalFines[0].total : 0,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
