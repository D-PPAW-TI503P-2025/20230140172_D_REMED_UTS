import { useState, useEffect } from 'react'
import axios from 'axios'
import './index.css'

function App() {
    const [books, setBooks] = useState([])
    const [role, setRole] = useState('public')
    const [userId, setUserId] = useState(1)
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState({ type: '', text: '' })
    const [location, setLocation] = useState({ latitude: null, longitude: null })

    // Form states
    const [bookForm, setBookForm] = useState({ title: '', author: '', stock: 0 })
    const [borrowForm, setBorrowForm] = useState({ bookId: '' })

    // Edit mode states
    const [isEditing, setIsEditing] = useState(false)
    const [editingBook, setEditingBook] = useState(null)

    // Borrow history states
    const [borrowHistory, setBorrowHistory] = useState([])
    const [historyLoading, setHistoryLoading] = useState(false)

    // Get user's geolocation
    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setLocation({
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude
                    })
                },
                (error) => {
                    console.error('Error getting location:', error)
                    setLocation({
                        latitude: -6.2088,
                        longitude: 106.8456
                    })
                }
            )
        } else {
            setLocation({
                latitude: -6.2088,
                longitude: 106.8456
            })
        }
    }, [])

    // Fetch books
    const fetchBooks = async () => {
        setLoading(true)
        try {
            const response = await axios.get('/api/books')
            setBooks(response.data.data)
            setMessage({ type: '', text: '' })
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to fetch books' })
        }
        setLoading(false)
    }

    useEffect(() => {
        fetchBooks()
    }, [])

    // API headers based on role
    const getHeaders = () => {
        if (role === 'public') return {}
        return {
            'x-user-role': role,
            'x-user-id': userId.toString()
        }
    }

    // Fetch borrow history based on role
    const fetchBorrowHistory = async () => {
        if (role === 'public') {
            setBorrowHistory([])
            return
        }

        setHistoryLoading(true)
        try {
            const endpoint = role === 'admin' ? '/api/borrow/history' : '/api/borrow/my-history'
            const response = await axios.get(endpoint, {
                headers: getHeaders()
            })
            setBorrowHistory(response.data.data)
        } catch (error) {
            console.error('Failed to fetch history:', error)
            setBorrowHistory([])
        }
        setHistoryLoading(false)
    }

    // Fetch history when role changes
    useEffect(() => {
        fetchBorrowHistory()
    }, [role])

    // Create book (Admin)
    const handleCreateBook = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            const response = await axios.post('/api/books', bookForm, {
                headers: getHeaders()
            })
            setMessage({ type: 'success', text: response.data.message })
            setBookForm({ title: '', author: '', stock: 0 })
            fetchBooks()
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to create book' })
        }
        setLoading(false)
    }

    // Delete book (Admin)
    const handleDeleteBook = async (id) => {
        if (!window.confirm('Are you sure you want to delete this book?')) return

        setLoading(true)
        try {
            const response = await axios.delete(`/api/books/${id}`, {
                headers: getHeaders()
            })
            setMessage({ type: 'success', text: response.data.message })
            fetchBooks()
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to delete book' })
        }
        setLoading(false)
    }

    // Edit book (Admin)
    const handleEditBook = (book) => {
        setIsEditing(true)
        setEditingBook(book)
        setBookForm({
            title: book.title,
            author: book.author,
            stock: book.stock
        })
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    // Update book (Admin)
    const handleUpdateBook = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            const response = await axios.put(`/api/books/${editingBook.id}`, bookForm, {
                headers: getHeaders()
            })
            setMessage({ type: 'success', text: response.data.message })
            setBookForm({ title: '', author: '', stock: 0 })
            setIsEditing(false)
            setEditingBook(null)
            fetchBooks()
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to update book' })
        }
        setLoading(false)
    }

    // Cancel edit mode
    const handleCancelEdit = () => {
        setIsEditing(false)
        setEditingBook(null)
        setBookForm({ title: '', author: '', stock: 0 })
    }

    // Borrow book (User)
    const handleBorrowBook = async (e) => {
        e.preventDefault()
        if (!location.latitude || !location.longitude) {
            setMessage({ type: 'error', text: 'Location not available. Please enable geolocation.' })
            return
        }

        setLoading(true)
        try {
            const response = await axios.post('/api/borrow', {
                bookId: parseInt(borrowForm.bookId),
                latitude: location.latitude,
                longitude: location.longitude
            }, {
                headers: getHeaders()
            })
            setMessage({ type: 'success', text: response.data.message })
            setBorrowForm({ bookId: '' })
            fetchBooks()
            fetchBorrowHistory()
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to borrow book' })
        }
        setLoading(false)
    }

    return (
        <div className="container">
            {/* Header */}
            <div className="header">
                <h1>📚 Library Management System</h1>
                <p>Sistem Manajemen Perpustakaan dengan Geolocation</p>
            </div>

            {/* Role Selector */}
            <div className="role-selector">
                <h3>Select Role:</h3>
                <div className="role-buttons">
                    <button
                        className={`role-btn ${role === 'public' ? 'active' : ''}`}
                        onClick={() => setRole('public')}
                    >
                        👤 Public
                    </button>
                    <button
                        className={`role-btn ${role === 'admin' ? 'active' : ''}`}
                        onClick={() => setRole('admin')}
                    >
                        🔐 Admin
                    </button>
                    <button
                        className={`role-btn ${role === 'user' ? 'active' : ''}`}
                        onClick={() => setRole('user')}
                    >
                        📖 User
                    </button>
                </div>
                <div className="current-role">
                    Current Role: <strong>{role.toUpperCase()}</strong> | User ID: {userId}
                </div>
            </div>

            {/* Message */}
            {message.text && (
                <div className={`message ${message.type}`}>
                    {message.text}
                </div>
            )}

            {/* Admin Section - Create/Edit Book */}
            {role === 'admin' && (
                <div className="section">
                    <h2>{isEditing ? '✏️ Edit Book (Admin Only)' : '➕ Add New Book (Admin Only)'}</h2>
                    <form onSubmit={isEditing ? handleUpdateBook : handleCreateBook}>
                        <div className="form-group">
                            <label>Title:</label>
                            <input
                                type="text"
                                value={bookForm.title}
                                onChange={(e) => setBookForm({ ...bookForm, title: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Author:</label>
                            <input
                                type="text"
                                value={bookForm.author}
                                onChange={(e) => setBookForm({ ...bookForm, author: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Stock:</label>
                            <input
                                type="number"
                                value={bookForm.stock}
                                onChange={(e) => setBookForm({ ...bookForm, stock: parseInt(e.target.value) })}
                                min="0"
                                required
                            />
                        </div>
                        <div className="form-buttons">
                            <button type="submit" className="btn btn-primary" disabled={loading}>
                                {loading ? (isEditing ? 'Updating...' : 'Adding...') : (isEditing ? 'Update Book' : 'Add Book')}
                            </button>
                            {isEditing && (
                                <button type="button" className="btn btn-secondary" onClick={handleCancelEdit}>
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            )}

            {/* Admin Section - Borrow History */}
            {role === 'admin' && (
                <div className="section">
                    <h2>📊 Borrow History (All Users)</h2>
                    {historyLoading && <div className="loading">Loading history...</div>}

                    {!historyLoading && borrowHistory.length === 0 && (
                        <p style={{ textAlign: 'center', color: '#999', padding: '20px' }}>
                            No borrow history yet.
                        </p>
                    )}

                    {!historyLoading && borrowHistory.length > 0 && (
                        <div className="history-table-container">
                            <table className="history-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>User ID</th>
                                        <th>Book Title</th>
                                        <th>Author</th>
                                        <th>Borrow Date</th>
                                        <th>Location</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {borrowHistory.map((log) => (
                                        <tr key={log.id}>
                                            <td>{log.id}</td>
                                            <td>{log.userId}</td>
                                            <td>{log.book?.title || 'N/A'}</td>
                                            <td>{log.book?.author || 'N/A'}</td>
                                            <td>{new Date(log.borrowDate).toLocaleString()}</td>
                                            <td>
                                                <small>
                                                    {log.latitude.toFixed(4)}, {log.longitude.toFixed(4)}
                                                </small>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            )}

            {/* User Section - Borrow Book */}
            {role === 'user' && (
                <div className="section">
                    <h2>📖 Borrow Book (User Only)</h2>

                    {/* Geolocation Info */}
                    <div className="geolocation-info">
                        <p>📍 Your Current Location:</p>
                        <small>
                            Latitude: {location.latitude?.toFixed(6) || 'Loading...'} |
                            Longitude: {location.longitude?.toFixed(6) || 'Loading...'}
                        </small>
                    </div>

                    <form onSubmit={handleBorrowBook}>
                        <div className="form-group">
                            <label>Select Book ID:</label>
                            <input
                                type="number"
                                value={borrowForm.bookId}
                                onChange={(e) => setBorrowForm({ bookId: e.target.value })}
                                placeholder="Enter book ID from the list below"
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-primary" disabled={loading || !location.latitude}>
                            {loading ? 'Borrowing...' : 'Borrow Book'}
                        </button>
                    </form>
                </div>
            )}

            {/* User Section - My Borrow History */}
            {role === 'user' && (
                <div className="section">
                    <h2>📖 My Borrow History</h2>
                    {historyLoading && <div className="loading">Loading your history...</div>}

                    {!historyLoading && borrowHistory.length === 0 && (
                        <p style={{ textAlign: 'center', color: '#999', padding: '20px' }}>
                            You haven't borrowed any books yet.
                        </p>
                    )}

                    {!historyLoading && borrowHistory.length > 0 && (
                        <div className="history-table-container">
                            <table className="history-table">
                                <thead>
                                    <tr>
                                        <th>Book Title</th>
                                        <th>Author</th>
                                        <th>Borrow Date</th>
                                        <th>Location</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {borrowHistory.map((log) => (
                                        <tr key={log.id}>
                                            <td>{log.book?.title || 'N/A'}</td>
                                            <td>{log.book?.author || 'N/A'}</td>
                                            <td>{new Date(log.borrowDate).toLocaleString()}</td>
                                            <td>
                                                <small>
                                                    {log.latitude.toFixed(4)}, {log.longitude.toFixed(4)}
                                                </small>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            )}

            {/* Books List */}
            <div className="section">
                <h2>📚 Available Books</h2>
                {loading && <div className="loading">Loading books...</div>}

                {!loading && books.length === 0 && (
                    <p style={{ textAlign: 'center', color: '#999', padding: '20px' }}>
                        No books available. {role === 'admin' && 'Add some books to get started!'}
                    </p>
                )}

                <div className="books-grid">
                    {books.map((book) => (
                        <div key={book.id} className="book-card">
                            <h3>{book.title}</h3>
                            <p>👤 Author: {book.author}</p>
                            <p>🆔 ID: {book.id}</p>
                            <div className="stock">
                                📦 Stock: {book.stock}
                            </div>

                            {role === 'admin' && (
                                <div className="book-actions">
                                    <button className="btn-edit" onClick={() => handleEditBook(book)}>
                                        ✏️ Edit
                                    </button>
                                    <button className="btn-delete" onClick={() => handleDeleteBook(book.id)}>
                                        🗑️ Delete
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default App
