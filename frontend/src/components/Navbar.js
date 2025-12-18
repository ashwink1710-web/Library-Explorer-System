import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Navbar.css';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          📚 Library Management
        </Link>

        <div className="nav-menu">
          {/* Admin only sees admin-specific links */}
          {isAuthenticated && user?.role === 'admin' ? (
            <>
              <Link to="/admin/dashboard" className="nav-link">
                Admin Dashboard
              </Link>
              <Link to="/admin/manage-books" className="nav-link">
                Manage Books
              </Link>
            </>
          ) : (
            <>
              <Link to="/" className="nav-link">
                Home
              </Link>
              <Link to="/books" className="nav-link">
                Books
              </Link>
            </>
          )}

          {isAuthenticated ? (
            <>
              {user?.role === 'user' && (
                <Link to="/dashboard" className="nav-link">
                  My Dashboard
                </Link>
              )}

              <Link to="/profile" className="nav-link">
                Profile
              </Link>

              <button onClick={handleLogout} className="nav-link logout-btn">
                Logout ({user?.name})
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                Login
              </Link>
              <Link to="/register" className="nav-link">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
