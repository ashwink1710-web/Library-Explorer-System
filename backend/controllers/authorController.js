const Author = require('../models/Author');

// @route   GET /api/authors
// @desc    Get all authors
// @access  Public
exports.getAuthors = async (req, res) => {
  try {
    const authors = await Author.find({ isActive: true });
    res.status(200).json({ success: true, data: authors });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   POST /api/authors
// @desc    Add author (Admin only)
// @access  Private/Admin
exports.addAuthor = async (req, res) => {
  try {
    const { name, bio, birthDate, nationality } = req.body;

    if (!name) {
      return res.status(400).json({ success: false, message: 'Please provide author name' });
    }

    const author = await Author.create({
      name,
      bio,
      birthDate,
      nationality,
    });

    res.status(201).json({ success: true, data: author });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   PUT /api/authors/:id
// @desc    Update author (Admin only)
// @access  Private/Admin
exports.updateAuthor = async (req, res) => {
  try {
    const { name, bio, birthDate, nationality } = req.body;

    let author = await Author.findByIdAndUpdate(
      req.params.id,
      { name, bio, birthDate, nationality },
      { new: true, runValidators: true }
    );

    if (!author) {
      return res.status(404).json({ success: false, message: 'Author not found' });
    }

    res.status(200).json({ success: true, data: author });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   DELETE /api/authors/:id
// @desc    Delete author (Admin only)
// @access  Private/Admin
exports.deleteAuthor = async (req, res) => {
  try {
    const author = await Author.findById(req.params.id);
    if (!author) {
      return res.status(404).json({ success: false, message: 'Author not found' });
    }

    author.isActive = false;
    await author.save();

    res.status(200).json({ success: true, message: 'Author deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
