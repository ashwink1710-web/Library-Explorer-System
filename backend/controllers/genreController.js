const Genre = require('../models/Genre');

// @route   GET /api/genres
// @desc    Get all genres
// @access  Public
exports.getGenres = async (req, res) => {
  try {
    const genres = await Genre.find({ isActive: true });
    res.status(200).json({ success: true, data: genres });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   POST /api/genres
// @desc    Add genre (Admin only)
// @access  Private/Admin
exports.addGenre = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ success: false, message: 'Please provide genre name' });
    }

    const genre = await Genre.create({
      name,
      description,
    });

    res.status(201).json({ success: true, data: genre });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   PUT /api/genres/:id
// @desc    Update genre (Admin only)
// @access  Private/Admin
exports.updateGenre = async (req, res) => {
  try {
    const { name, description } = req.body;

    let genre = await Genre.findByIdAndUpdate(
      req.params.id,
      { name, description },
      { new: true, runValidators: true }
    );

    if (!genre) {
      return res.status(404).json({ success: false, message: 'Genre not found' });
    }

    res.status(200).json({ success: true, data: genre });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   DELETE /api/genres/:id
// @desc    Delete genre (Admin only)
// @access  Private/Admin
exports.deleteGenre = async (req, res) => {
  try {
    const genre = await Genre.findById(req.params.id);
    if (!genre) {
      return res.status(404).json({ success: false, message: 'Genre not found' });
    }

    genre.isActive = false;
    await genre.save();

    res.status(200).json({ success: true, message: 'Genre deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
