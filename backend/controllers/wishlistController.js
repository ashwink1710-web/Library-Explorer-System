const Wishlist = require('../models/Wishlist');
const Book = require('../models/Book');

// @route   POST /api/wishlist/add
// @desc    Add book to wishlist
// @access  Private
exports.addToWishlist = async (req, res) => {
  try {
    const { bookId } = req.body;
    const userId = req.user.id;

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ success: false, message: 'Book not found' });
    }

    const existing = await Wishlist.findOne({ user: userId, book: bookId });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Book already in wishlist' });
    }

    const wishlistItem = await Wishlist.create({ user: userId, book: bookId });

    res.status(201).json({ success: true, data: wishlistItem });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   DELETE /api/wishlist/remove/:bookId
// @desc    Remove book from wishlist
// @access  Private
exports.removeFromWishlist = async (req, res) => {
  try {
    const { bookId } = req.params;
    const userId = req.user.id;

    const result = await Wishlist.findOneAndDelete({ user: userId, book: bookId });
    if (!result) {
      return res.status(404).json({ success: false, message: 'Book not in wishlist' });
    }

    res.status(200).json({ success: true, message: 'Book removed from wishlist' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   GET /api/wishlist
// @desc    Get user's wishlist
// @access  Private
exports.getWishlist = async (req, res) => {
  try {
    const userId = req.user.id;

    const wishlist = await Wishlist.find({ user: userId })
      .populate({
        path: 'book',
        populate: [
          { path: 'author' },
          { path: 'genre' }
        ]
      })
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: wishlist });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   GET /api/wishlist/check/:bookId
// @desc    Check if book is in wishlist
// @access  Private
exports.checkWishlist = async (req, res) => {
  try {
    const { bookId } = req.params;
    const userId = req.user.id;

    const exists = await Wishlist.findOne({ user: userId, book: bookId });

    res.status(200).json({ success: true, inWishlist: !!exists });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
