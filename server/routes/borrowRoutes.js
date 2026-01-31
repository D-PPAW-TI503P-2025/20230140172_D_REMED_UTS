const express = require('express');
const router = express.Router();
const { requireUser, requireAdmin } = require('../middlewares/authMiddleware');
const { borrowBook, getBorrowHistory, getMyBorrowHistory } = require('../controllers/borrowController');

// User routes
router.post('/', requireUser, borrowBook);
router.get('/my-history', requireUser, getMyBorrowHistory);

// Admin routes
router.get('/history', requireAdmin, getBorrowHistory);

module.exports = router;
