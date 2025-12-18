const express = require('express');
const {
  getGenres,
  addGenre,
  updateGenre,
  deleteGenre,
} = require('../controllers/genreController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', getGenres);
router.post('/', protect, authorize('admin'), addGenre);
router.put('/:id', protect, authorize('admin'), updateGenre);
router.delete('/:id', protect, authorize('admin'), deleteGenre);

module.exports = router;
