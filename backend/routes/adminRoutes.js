const express = require('express');
const {
  getDashboardStats,
  getUserStatistics,
  getBookStatistics,
  getActivityLogs,
  getMonthlyReport,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/dashboard/stats', protect, authorize('admin'), getDashboardStats);
router.get('/users/statistics', protect, authorize('admin'), getUserStatistics);
router.get('/books/statistics', protect, authorize('admin'), getBookStatistics);
router.get('/activity-logs', protect, authorize('admin'), getActivityLogs);
router.get('/monthly-report', protect, authorize('admin'), getMonthlyReport);

module.exports = router;
