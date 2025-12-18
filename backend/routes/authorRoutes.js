const express = require('express');
const {
  getAuthors,
  addAuthor,
  updateAuthor,
  deleteAuthor,
} = require('../controllers/authorController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', getAuthors);
router.post('/', protect, authorize('admin'), addAuthor);
router.put('/:id', protect, authorize('admin'), updateAuthor);
router.delete('/:id', protect, authorize('admin'), deleteAuthor);

module.exports = router;
