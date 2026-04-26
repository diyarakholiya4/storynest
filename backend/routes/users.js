const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const User = require('../models/User');
const Book = require('../models/Book');

// @route   GET /api/users/me
// @desc    Get current user profile (including populated favorites)
// @access  Private
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password').populate('favorites');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/users/favorites/:bookId
// @desc    Add or remove a book from favorites
// @access  Private
router.post('/favorites/:bookId', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const bookId = req.params.bookId;

    // Check if book exists
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    // Check if already in favorites
    const isFavorite = user.favorites.includes(bookId);

    if (isFavorite) {
      // Remove from favorites
      user.favorites = user.favorites.filter(id => id.toString() !== bookId);
    } else {
      // Add to favorites
      user.favorites.push(bookId);
    }

    await user.save();
    
    // Return updated user profile
    const updatedUser = await User.findById(req.user.id).select('-password').populate('favorites');
    res.json(updatedUser);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
