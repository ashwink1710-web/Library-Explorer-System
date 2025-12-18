const express = require('express');
const {
  addToWishlist,
  removeFromWishlist,
  getWishlist,
  checkWishlist,
} = require('../controllers/wishlistController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.post('/add', addToWishlist);
router.delete('/remove/:bookId', removeFromWishlist);
router.get('/', getWishlist);
router.get('/check/:bookId', checkWishlist);

module.exports = router;
