const { Book, BorrowLog } = require('../models');
const { sequelize } = require('../config/database');

/**
 * Borrow Controller
 * Handles book borrowing with geolocation
 */

// POST borrow book (User only)
const borrowBook = async (req, res, next) => {
    const transaction = await sequelize.transaction();

    try {
        const { bookId, latitude, longitude } = req.body;
        const userId = req.user.id;

        // Validation
        if (!bookId) {
            await transaction.rollback();
            return res.status(400).json({
                success: false,
                message: 'Book ID is required'
            });
        }

        if (latitude === undefined || longitude === undefined) {
            await transaction.rollback();
            return res.status(400).json({
                success: false,
                message: 'Latitude and longitude are required'
            });
        }

        // Validate latitude and longitude ranges
        if (latitude < -90 || latitude > 90) {
            await transaction.rollback();
            return res.status(400).json({
                success: false,
                message: 'Latitude must be between -90 and 90'
            });
        }

        if (longitude < -180 || longitude > 180) {
            await transaction.rollback();
            return res.status(400).json({
                success: false,
                message: 'Longitude must be between -180 and 180'
            });
        }

        // Find book
        const book = await Book.findByPk(bookId, { transaction });

        if (!book) {
            await transaction.rollback();
            return res.status(404).json({
                success: false,
                message: 'Book not found'
            });
        }

        // Check stock availability
        if (book.stock <= 0) {
            await transaction.rollback();
            return res.status(400).json({
                success: false,
                message: 'Book is out of stock'
            });
        }

        // Decrease stock
        await book.update(
            { stock: book.stock - 1 },
            { transaction }
        );

        // Create borrow log
        const borrowLog = await BorrowLog.create({
            userId,
            bookId,
            borrowDate: new Date(),
            latitude: parseFloat(latitude),
            longitude: parseFloat(longitude)
        }, { transaction });

        await transaction.commit();

        res.status(201).json({
            success: true,
            message: 'Book borrowed successfully',
            data: {
                borrowLog,
                book: {
                    id: book.id,
                    title: book.title,
                    author: book.author,
                    remainingStock: book.stock
                }
            }
        });
    } catch (error) {
        await transaction.rollback();
        next(error);
    }
};

// GET all borrow history (Admin only)
const getBorrowHistory = async (req, res, next) => {
    try {
        const borrowLogs = await BorrowLog.findAll({
            include: [{
                model: Book,
                as: 'book',
                attributes: ['id', 'title', 'author']
            }],
            order: [['borrowDate', 'DESC']]
        });

        res.status(200).json({
            success: true,
            message: 'Borrow history retrieved successfully',
            data: borrowLogs
        });
    } catch (error) {
        next(error);
    }
};

// GET user's personal borrow history (User only)
const getMyBorrowHistory = async (req, res, next) => {
    try {
        const userId = req.user.id;

        const borrowLogs = await BorrowLog.findAll({
            where: { userId },
            include: [{
                model: Book,
                as: 'book',
                attributes: ['id', 'title', 'author']
            }],
            order: [['borrowDate', 'DESC']]
        });

        res.status(200).json({
            success: true,
            message: 'Your borrow history retrieved successfully',
            data: borrowLogs
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    borrowBook,
    getBorrowHistory,
    getMyBorrowHistory
};
