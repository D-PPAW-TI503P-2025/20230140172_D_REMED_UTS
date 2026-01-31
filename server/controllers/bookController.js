const { Book } = require('../models');

/**
 * Book Controller
 * Handles CRUD operations for books
 */

// GET all books (Public)
const getAllBooks = async (req, res, next) => {
    try {
        const books = await Book.findAll({
            order: [['createdAt', 'DESC']]
        });

        res.status(200).json({
            success: true,
            message: 'Books retrieved successfully',
            data: books
        });
    } catch (error) {
        next(error);
    }
};

// GET book by ID (Public)
const getBookById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const book = await Book.findByPk(id);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: 'Book not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Book retrieved successfully',
            data: book
        });
    } catch (error) {
        next(error);
    }
};

// POST create book (Admin only)
const createBook = async (req, res, next) => {
    try {
        const { title, author, stock } = req.body;

        // Validation
        if (!title || !author) {
            return res.status(400).json({
                success: false,
                message: 'Title and author are required'
            });
        }

        const book = await Book.create({
            title,
            author,
            stock: stock || 0
        });

        res.status(201).json({
            success: true,
            message: 'Book created successfully',
            data: book
        });
    } catch (error) {
        next(error);
    }
};

// PUT update book (Admin only)
const updateBook = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { title, author, stock } = req.body;

        const book = await Book.findByPk(id);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: 'Book not found'
            });
        }

        // Validation
        if (title !== undefined && !title) {
            return res.status(400).json({
                success: false,
                message: 'Title cannot be empty'
            });
        }

        if (author !== undefined && !author) {
            return res.status(400).json({
                success: false,
                message: 'Author cannot be empty'
            });
        }

        await book.update({
            title: title || book.title,
            author: author || book.author,
            stock: stock !== undefined ? stock : book.stock
        });

        res.status(200).json({
            success: true,
            message: 'Book updated successfully',
            data: book
        });
    } catch (error) {
        next(error);
    }
};

// DELETE book (Admin only)
const deleteBook = async (req, res, next) => {
    try {
        const { id } = req.params;

        const book = await Book.findByPk(id);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: 'Book not found'
            });
        }

        await book.destroy();

        res.status(200).json({
            success: true,
            message: 'Book deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
};
