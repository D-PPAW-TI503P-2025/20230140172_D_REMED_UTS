const express = require('express');
const router = express.Router();
const { requireAdmin } = require('../middlewares/authMiddleware');
const {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
} = require('../controllers/bookController');

// Public routes
router.get('/', getAllBooks);
router.get('/:id', getBookById);

// Admin only routes
router.post('/', requireAdmin, createBook);
router.put('/:id', requireAdmin, updateBook);
router.delete('/:id', requireAdmin, deleteBook);

module.exports = router;
