const express = require('express');
const {
  borrowBook,
  returnBook,
  getBorrowingHistory,
  getActiveBorrowings,
  renewBorrowing,
} = require('../controllers/borrowingController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/borrow', protect, borrowBook);
router.post('/return', protect, returnBook);
router.get('/history', protect, getBorrowingHistory);
router.get('/active', protect, getActiveBorrowings);
router.post('/renew', protect, renewBorrowing);

module.exports = router;
