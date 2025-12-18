import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { bookService } from '../services/api';
import '../styles/Home.css';

const Home = () => {
  const [trendingBooks, setTrendingBooks] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ books: 0, users: 0, borrowed: 0 });

  useEffect(() => {
    fetchData();
    animateStats();
  }, []);

  const fetchData = async () => {
    try {
      const [trendingRes, newRes, topRes] = await Promise.all([
        bookService.getTrending(),
        bookService.getNewArrivals(),
        bookService.getTopRated(),
      ]);
      setTrendingBooks(trendingRes.data.data.slice(0, 6));
      setNewArrivals(newRes.data.data.slice(0, 6));
      setTopRated(topRes.data.data.slice(0, 6));
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  const animateStats = () => {
    const targets = { books: 129, users: 500, borrowed: 1250 };
    const duration = 2000;
    const steps = 50;
    const interval = duration / steps;

    let current = { books: 0, users: 0, borrowed: 0 };
    const increment = {
      books: targets.books / steps,
      users: targets.users / steps,
      borrowed: targets.borrowed / steps,
    };

    const timer = setInterval(() => {
      current.books = Math.min(current.books + increment.books, targets.books);
      current.users = Math.min(current.users + increment.users, targets.users);
      current.borrowed = Math.min(current.borrowed + increment.borrowed, targets.borrowed);

      setStats({
        books: Math.floor(current.books),
        users: Math.floor(current.users),
        borrowed: Math.floor(current.borrowed),
      });

      if (current.books >= targets.books) clearInterval(timer);
    }, interval);
  };

  const renderStars = (rating) => {
    return (
      <div className="book-rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} className={star <= rating ? 'star filled' : 'star'}>★</span>
        ))}
        <span className="rating-value">{rating > 0 ? rating.toFixed(1) : 'New'}</span>
      </div>
    );
  };

  const BookCard = ({ book, index }) => (
    <Link to={`/books`} className="book-card" style={{ animationDelay: `${index * 0.1}s` }}>
      <div className="book-image">
        {book.coverImage ? (
          <img src={book.coverImage} alt={book.title} />
        ) : (
          <div className="no-image">📚</div>
        )}
        <div className="book-overlay">
          <span className="view-btn">View Details</span>
        </div>
      </div>
      <div className="book-info">
        <h4>{book.title}</h4>
        <p className="author">{book.author?.name}</p>
        {renderStars(book.rating || 0)}
      </div>
    </Link>
  );

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to <span className="highlight">LibraryHub</span></h1>
          <p>Discover, Borrow, and Explore Your Next Favorite Book</p>
          <div className="hero-buttons">
            <Link to="/books" className="cta-button primary">
              <span>📚</span> Browse Collection
            </Link>
            <Link to="/register" className="cta-button secondary">
              <span>✨</span> Join Now
            </Link>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-number">{stats.books}+</span>
            <span className="stat-label">Books</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{stats.users}+</span>
            <span className="stat-label">Members</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{stats.borrowed}+</span>
            <span className="stat-label">Borrowed</span>
          </div>
        </div>
      </section>

      {!loading && trendingBooks.length > 0 && (
        <section className="book-section">
          <div className="section-header">
            <h2>🔥 Trending Now</h2>
            <Link to="/books" className="see-all">See All →</Link>
          </div>
          <div className="books-row">
            {trendingBooks.map((book, index) => (
              <BookCard key={book._id} book={book} index={index} />
            ))}
          </div>
        </section>
      )}

      {!loading && newArrivals.length > 0 && (
        <section className="book-section">
          <div className="section-header">
            <h2>✨ New Arrivals</h2>
            <Link to="/books" className="see-all">See All →</Link>
          </div>
          <div className="books-row">
            {newArrivals.map((book, index) => (
              <BookCard key={book._id} book={book} index={index} />
            ))}
          </div>
        </section>
      )}

      {!loading && topRated.length > 0 && (
        <section className="book-section">
          <div className="section-header">
            <h2>⭐ Top Rated</h2>
            <Link to="/books" className="see-all">See All →</Link>
          </div>
          <div className="books-row">
            {topRated.map((book, index) => (
              <BookCard key={book._id} book={book} index={index} />
            ))}
          </div>
        </section>
      )}

      <section className="features">
        <h2>Why Choose LibraryHub?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>Vast Collection</h3>
            <p>Access thousands of books across 20+ genres</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Instant Borrowing</h3>
            <p>Borrow books with just one click</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">❤️</div>
            <h3>Wishlist</h3>
            <p>Save your favorite books for later</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⭐</div>
            <h3>Reviews & Ratings</h3>
            <p>Share and read honest book reviews</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔔</div>
            <h3>Due Reminders</h3>
            <p>Never miss a return date</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Reading Stats</h3>
            <p>Track your reading journey</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Start Reading?</h2>
        <p>Join thousands of book lovers and start your reading journey today</p>
        <Link to="/register" className="cta-button primary large">
          Get Started Free
        </Link>
      </section>
    </div>
  );
};

export default Home;
