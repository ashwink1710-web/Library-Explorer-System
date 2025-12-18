const express = require('express');
const {
  getBooks,
  getBook,
  addBook,
  updateBook,
  deleteBook,
  getBooksByAuthor,
  getBooksByGenre,
  getTrendingBooks,
  getNewArrivals,
  getTopRatedBooks,
  getBookReviews,
} = require('../controllers/bookController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/trending', getTrendingBooks);
router.get('/new-arrivals', getNewArrivals);
router.get('/top-rated', getTopRatedBooks);
router.get('/:id/reviews', getBookReviews);
router.get('/', getBooks);
router.get('/:id', getBook);
router.post('/', protect, authorize('admin'), addBook);
router.put('/:id', protect, authorize('admin'), updateBook);
router.delete('/:id', protect, authorize('admin'), deleteBook);
router.get('/author/:authorId', getBooksByAuthor);
router.get('/genre/:genreId', getBooksByGenre);

module.exports = router;
