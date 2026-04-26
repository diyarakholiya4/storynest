const express = require('express');
const router = express.Router();
const Book = require('../models/Book');
const auth = require('../middleware/authMiddleware');

// @route   GET /api/books
// @desc    Get all books
// @access  Public
router.get('/', async (req, res) => {
  try {
    const books = await Book.find().select('-content'); // Don't send full content in list
    res.json(books);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/books/:id
// @desc    Get book by ID (including content)
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json(book);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/books
// @desc    Add a new book (Admin only in real app, but public here for demo)
// @access  Public
router.post('/', async (req, res) => {
  try {
    const { title, author, category, coverImage, description, content } = req.body;
    
    const newBook = new Book({
      title,
      author,
      category,
      coverImage,
      description,
      content
    });

    const book = await newBook.save();
    res.json(book);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
