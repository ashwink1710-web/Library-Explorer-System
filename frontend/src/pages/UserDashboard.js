import React, { useState, useEffect } from 'react';
import { borrowingService } from '../services/api';
import '../styles/Dashboard.css';

const UserDashboard = () => {
  const [activeBorrowings, setActiveBorrowings] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('active');
  const [showReturnModal, setShowReturnModal] = useState(false);
  const [selectedBorrowing, setSelectedBorrowing] = useState(null);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [borrowingsRes, historyRes] = await Promise.all([
        borrowingService.getActive(),
        borrowingService.getHistory(),
      ]);
      setActiveBorrowings(borrowingsRes.data.data);
      setHistory(historyRes.data.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const openReturnModal = (borrowing) => {
    setSelectedBorrowing(borrowing);
    setRating(0);
    setHoverRating(0);
    setFeedback('');
    setShowReturnModal(true);
  };

  const closeReturnModal = () => {
    setShowReturnModal(false);
    setSelectedBorrowing(null);
    setRating(0);
    setFeedback('');
  };

  const handleReturn = async () => {
    if (rating === 0) {
      alert('Please provide a rating before returning the book');
      return;
    }
    try {
      await borrowingService.returnBook(selectedBorrowing._id, rating, feedback);
      closeReturnModal();
      fetchData();
      alert('Book returned successfully! Thank you for your feedback.');
    } catch (error) {
      alert('Error returning book');
    }
  };

  const handleRenew = async (borrowingId) => {
    try {
      await borrowingService.renewBorrowing(borrowingId);
      fetchData();
      alert('Book renewed successfully');
    } catch (error) {
      alert('Error renewing book');
    }
  };

  const renderStars = (currentRating, isInteractive = false) => {
    return (
      <div className="star-rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`star ${star <= (isInteractive ? (hoverRating || rating) : currentRating) ? 'filled' : ''}`}
            onClick={isInteractive ? () => setRating(star) : undefined}
            onMouseEnter={isInteractive ? () => setHoverRating(star) : undefined}
            onMouseLeave={isInteractive ? () => setHoverRating(0) : undefined}
            style={isInteractive ? { cursor: 'pointer' } : {}}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="dashboard">
      <h1>My Dashboard</h1>

      <div className="dashboard-tabs">
        <button
          className={activeTab === 'active' ? 'active' : ''}
          onClick={() => setActiveTab('active')}
        >
          Active Borrowings ({activeBorrowings.length})
        </button>
        <button
          className={activeTab === 'history' ? 'active' : ''}
          onClick={() => setActiveTab('history')}
        >
          History
        </button>
      </div>

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div className="dashboard-content">
          {activeTab === 'active' && (
            <div className="borrowings-list">
              {activeBorrowings.length === 0 ? (
                <p>No active borrowings</p>
              ) : (
                activeBorrowings.map((borrowing) => (
                  <div key={borrowing._id} className="borrowing-card">
                    <h3>{borrowing.book?.title}</h3>
                    <p>Author: {borrowing.book?.author?.name}</p>
                    <p>
                      Due Date: {new Date(borrowing.dueDate).toLocaleDateString()}
                    </p>
                    <p>Renewals: {borrowing.renewalCount}/2</p>
                    <div className="actions">
                      <button
                        onClick={() => openReturnModal(borrowing)}
                        className="btn-return"
                      >
                        Return
                      </button>
                      <button
                        onClick={() => handleRenew(borrowing._id)}
                        disabled={borrowing.renewalCount >= 2}
                        className="btn-renew"
                      >
                        Renew
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'history' && (
            <div className="history-list">
              {history.length === 0 ? (
                <p>No history</p>
              ) : (
                history.map((record) => (
                  <div key={record._id} className="history-item">
                    <p>
                      <strong>{record.book?.title}</strong> - {record.status}
                    </p>
                    <p>
                      Borrowed: {new Date(record.borrowDate).toLocaleDateString()}
                      {record.returnDate && (
                        <> | Returned: {new Date(record.returnDate).toLocaleDateString()}</>
                      )}
                    </p>
                    {record.rating && (
                      <div className="history-rating">
                        <span>Your Rating: </span>
                        {renderStars(record.rating)}
                      </div>
                    )}
                    {record.feedback && (
                      <p className="history-feedback">Feedback: "{record.feedback}"</p>
                    )}
                    {record.fine > 0 && <p className="fine">Fine: Rs. {record.fine}</p>}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      )}

      {/* Return Book Modal */}
      {showReturnModal && selectedBorrowing && (
        <div className="modal-overlay" onClick={closeReturnModal}>
          <div className="modal-content return-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeReturnModal}>&times;</button>
            <h2>Return Book</h2>
            <h3>{selectedBorrowing.book?.title}</h3>
            
            <div className="rating-section">
              <label>Rate this book (required):</label>
              {renderStars(rating, true)}
              <p className="rating-text">
                {rating === 0 && 'Click to rate'}
                {rating === 1 && 'Poor'}
                {rating === 2 && 'Fair'}
                {rating === 3 && 'Good'}
                {rating === 4 && 'Very Good'}
                {rating === 5 && 'Excellent'}
              </p>
            </div>

            <div className="feedback-section">
              <label>Your Feedback (optional):</label>
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Share your thoughts about this book..."
                rows={4}
              />
            </div>

            <div className="modal-actions">
              <button className="btn-cancel" onClick={closeReturnModal}>Cancel</button>
              <button className="btn-confirm-return" onClick={handleReturn}>
                Submit & Return Book
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
