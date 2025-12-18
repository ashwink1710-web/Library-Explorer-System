const Book = require('../models/Book');
const Author = require('../models/Author');
const Genre = require('../models/Genre');
const logActivity = require('../utils/activityLogger');

// @route   GET /api/books
// @desc    Get all books with filters and search
// @access  Public
exports.getBooks = async (req, res) => {
  try {
    let query = { isActive: true };

    if (req.query.search) {
      const searchRegex = new RegExp(req.query.search, 'i');
      query.$or = [
        { title: searchRegex },
      ];
    }

    if (req.query.genre) {
      query.genre = req.query.genre;
    }

    if (req.query.author) {
      query.author = req.query.author;
    }

    if (req.query.status) {
      query.status = req.query.status;
    }

    let sortQuery = {};
    if (req.query.sort === 'latest') {
      sortQuery = { createdAt: -1 };
    } else if (req.query.sort === 'popular') {
      sortQuery = { borrowCount: -1 };
    } else if (req.query.sort === 'az') {
      sortQuery = { title: 1 };
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const books = await Book.find(query)
      .populate('author')
      .populate('genre')
      .sort(sortQuery)
      .skip(skip)
      .limit(limit);

    const total = await Book.countDocuments(query);

    res.status(200).json({
      success: true,
      data: books,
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

// @route   GET /api/books/:id
// @desc    Get book by ID
// @access  Public
exports.getBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    ).populate('author').populate('genre');

    if (!book) {
      return res.status(404).json({ success: false, message: 'Book not found' });
    }

    res.status(200).json({ success: true, data: book });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   POST /api/books
// @desc    Add new book (Admin only)
// @access  Private/Admin
exports.addBook = async (req, res) => {
  try {
    const { title, author, genre, isbn, description, edition, publisher, publicationYear, pages, totalCopies } = req.body;

    if (!title || !author || !genre) {
      return res.status(400).json({ success: false, message: 'Please provide required fields' });
    }

    const book = await Book.create({
      title,
      author,
      genre,
      isbn,
      description,
      edition,
      publisher,
      publicationYear,
      pages,
      totalCopies,
      availableCopies: totalCopies,
    });

    await logActivity(req.user.id, 'CREATE_BOOK', book._id, { action: 'Book created' }, req);

    res.status(201).json({ success: true, data: book });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   PUT /api/books/:id
// @desc    Update book (Admin only)
// @access  Private/Admin
exports.updateBook = async (req, res) => {
  try {
    const { title, author, genre, isbn, description, edition, publisher, publicationYear, pages, totalCopies } = req.body;

    let book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ success: false, message: 'Book not found' });
    }

    const updateData = {
      title: title || book.title,
      author: author || book.author,
      genre: genre || book.genre,
      isbn: isbn || book.isbn,
      description: description || book.description,
      edition: edition || book.edition,
      publisher: publisher || book.publisher,
      publicationYear: publicationYear || book.publicationYear,
      pages: pages || book.pages,
    };

    if (totalCopies) {
      const difference = totalCopies - book.totalCopies;
      updateData.totalCopies = totalCopies;
      updateData.availableCopies = book.availableCopies + difference;
    }

    book = await Book.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });

    await logActivity(req.user.id, 'UPDATE_BOOK', book._id, { action: 'Book updated' }, req);

    res.status(200).json({ success: true, data: book });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   DELETE /api/books/:id
// @desc    Delete book (Admin only)
// @access  Private/Admin
exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ success: false, message: 'Book not found' });
    }

    book.isActive = false;
    await book.save();

    await logActivity(req.user.id, 'DELETE_BOOK', book._id, { action: 'Book deleted' }, req);

    res.status(200).json({ success: true, message: 'Book deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   GET /api/books/author/:authorId
// @desc    Get books by author
// @access  Public
exports.getBooksByAuthor = async (req, res) => {
  try {
    const books = await Book.find({ author: req.params.authorId, isActive: true }).populate('genre');
    res.status(200).json({ success: true, data: books });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   GET /api/books/genre/:genreId
// @desc    Get books by genre
// @access  Public
exports.getBooksByGenre = async (req, res) => {
  try {
    const books = await Book.find({ genre: req.params.genreId, isActive: true }).populate('author');
    res.status(200).json({ success: true, data: books });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   GET /api/books/trending
// @desc    Get trending/popular books
// @access  Public
exports.getTrendingBooks = async (req, res) => {
  try {
    const books = await Book.find({ isActive: true })
      .populate('author')
      .populate('genre')
      .sort({ borrowCount: -1, rating: -1 })
      .limit(10);

    res.status(200).json({ success: true, data: books });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   GET /api/books/new-arrivals
// @desc    Get newly added books
// @access  Public
exports.getNewArrivals = async (req, res) => {
  try {
    const books = await Book.find({ isActive: true })
      .populate('author')
      .populate('genre')
      .sort({ createdAt: -1 })
      .limit(10);

    res.status(200).json({ success: true, data: books });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   GET /api/books/top-rated
// @desc    Get top rated books
// @access  Public
exports.getTopRatedBooks = async (req, res) => {
  try {
    const books = await Book.find({ isActive: true, rating: { $gt: 0 } })
      .populate('author')
      .populate('genre')
      .sort({ rating: -1 })
      .limit(10);

    res.status(200).json({ success: true, data: books });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   GET /api/books/:id/reviews
// @desc    Get book reviews
// @access  Public
exports.getBookReviews = async (req, res) => {
  try {
    const Borrowing = require('../models/Borrowing');
    const reviews = await Borrowing.find({ 
      book: req.params.id, 
      rating: { $exists: true, $ne: null } 
    })
      .populate('user', 'name')
      .sort({ updatedAt: -1 })
      .limit(20);

    res.status(200).json({ success: true, data: reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
