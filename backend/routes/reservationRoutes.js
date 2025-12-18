const express = require('express');
const {
  reserveBook,
  cancelReservation,
  getUserReservations,
  getBookReservations,
} = require('../controllers/reservationController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/reserve', protect, reserveBook);
router.delete('/:id', protect, cancelReservation);
router.get('/user', protect, getUserReservations);
router.get('/book/:bookId', protect, authorize('admin'), getBookReservations);

module.exports = router;
