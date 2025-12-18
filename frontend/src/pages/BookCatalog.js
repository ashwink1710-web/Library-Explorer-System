import React, { useState, useEffect } from 'react';
import { bookService, genreService, borrowingService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import '../styles/BookCatalog.css';

const BookCatalog = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('');
  const [sort, setSort] = useState('latest');
  const [genres, setGenres] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [borrowing, setBorrowing] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [borrowDays, setBorrowDays] = useState(14);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    fetchBooks();
  }, [search, genre, sort]);

  const fetchGenres = async () => {
    try {
      const response = await genreService.getGenres();
      setGenres(response.data.data);
    } catch (error) {
      console.error('Error fetching genres:', error);
    }
  };

  useEffect(() => {
    fetchGenres();
  }, []);

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const response = await bookService.getBooks({
        search,
        genre,
        sort,
        limit: 20,
      });
      setBooks(response.data.data);
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (book) => {
    setSelectedBook(book);
    setShowModal(true);
    setMessage({ type: '', text: '' });
    setBorrowDays(14);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedBook(null);
    setMessage({ type: '', text: '' });
    setBorrowDays(14);
  };

  const handleBorrowBook = async () => {
    if (!isAuthenticated) {
      setMessage({ type: 'error', text: 'Please login to borrow books' });
      return;
    }

    setBorrowing(true);
    try {
      await borrowingService.borrowBook(selectedBook._id, borrowDays);
      setMessage({ type: 'success', text: `Book borrowed successfully! Due in ${borrowDays} days.` });
      // Update the book's available copies locally
      setBooks(books.map(b => 
        b._id === selectedBook._id 
          ? { ...b, availableCopies: b.availableCopies - 1 }
          : b
      ));
      setSelectedBook({ ...selectedBook, availableCopies: selectedBook.availableCopies - 1 });
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to borrow book' });
    } finally {
      setBorrowing(false);
    }
  };

  return (
    <div className="book-catalog">
      <h1>Book Catalog</h1>
      
      <div className="filters">
        <input
          type="text"
          placeholder="Search by title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="sort-select">
          <option value="latest">Latest</option>
          <option value="popular">Most Popular</option>
          <option value="az">A-Z</option>
        </select>

        <select value={genre} onChange={(e) => setGenre(e.target.value)} className="genre-select">
          <option value="">All Genres</option>
          {genres.map((g) => (
            <option key={g._id} value={g._id}>
              {g.name}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="loading">Loading books...</div>
      ) : (
        <div className="books-grid">
          {books.map((book) => (
            <div key={book._id} className="book-card">
              <div className="book-cover">
                {book.coverImage ? (
                  <img src={book.coverImage} alt={book.title} />
                ) : (
                  <div className="placeholder-cover">{book.title.charAt(0)}</div>
                )}
              </div>
              <h3>{book.title}</h3>
              <p className="author">{book.author?.name}</p>
              <p className="genre">{book.genre?.name}</p>
              <div className="book-stats">
                <span className={`status ${book.status.toLowerCase()}`}>
                  {book.status}
                </span>
                <span className="availability">
                  {book.availableCopies} available
                </span>
              </div>
              <button className="btn-detail" onClick={() => handleViewDetails(book)}>View Details</button>
            </div>
          ))}
        </div>
      )}

      {/* Book Detail Modal */}
      {showModal && selectedBook && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>&times;</button>
            
            <div className="modal-body">
              <div className="modal-book-cover">
                {selectedBook.coverImage ? (
                  <img src={selectedBook.coverImage} alt={selectedBook.title} />
                ) : (
                  <div className="placeholder-cover-large">{selectedBook.title.charAt(0)}</div>
                )}
              </div>
              
              <div className="modal-book-info">
                <h2>{selectedBook.title}</h2>
                <p className="modal-author">by {selectedBook.author?.name || 'Unknown Author'}</p>
                
                <div className="modal-details">
                  <p><strong>Genre:</strong> {selectedBook.genre?.name || 'N/A'}</p>
                  <p><strong>ISBN:</strong> {selectedBook.isbn || 'N/A'}</p>
                  <p><strong>Published:</strong> {selectedBook.publishedYear || 'N/A'}</p>
                  <p><strong>Total Copies:</strong> {selectedBook.totalCopies}</p>
                  <p><strong>Available:</strong> {selectedBook.availableCopies}</p>
                  <p><strong>Status:</strong> <span className={`status ${selectedBook.status?.toLowerCase()}`}>{selectedBook.status}</span></p>
                </div>
                
                <div className="modal-description">
                  <h4>Description</h4>
                  <p>{selectedBook.description || 'No description available.'}</p>
                </div>

                {message.text && (
                  <div className={`modal-message ${message.type}`}>
                    {message.text}
                  </div>
                )}
                
                {selectedBook.availableCopies > 0 ? (
                  <div className="borrow-section">
                    <div className="borrow-duration">
                      <label htmlFor="borrowDays">Borrow Duration</label>
                      <select 
                        id="borrowDays" 
                        value={borrowDays} 
                        onChange={(e) => setBorrowDays(Number(e.target.value))}
                        className="duration-select"
                      >
                        <option value={7}>7 Days (1 Week)</option>
                        <option value={14}>14 Days (2 Weeks)</option>
                        <option value={21}>21 Days (3 Weeks)</option>
                        <option value={30}>30 Days (1 Month)</option>
                      </select>
                    </div>
                    <div className="modal-actions">
                      <button 
                        className="btn-borrow" 
                        onClick={handleBorrowBook}
                        disabled={borrowing}
                      >
                        {borrowing ? 'Borrowing...' : 'Borrow Book'}
                      </button>
                      <button className="btn-close" onClick={closeModal}>Close</button>
                    </div>
                  </div>
                ) : (
                  <div className="modal-actions">
                    <button className="btn-unavailable" disabled>
                      Currently Unavailable
                    </button>
                    <button className="btn-close" onClick={closeModal}>Close</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookCatalog;
