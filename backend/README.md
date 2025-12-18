# Library Management System - Backend

Express.js backend for the library management system with MongoDB.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure `.env` file with MongoDB URI and JWT secret

3. Start the server:
```bash
npm run dev
```

Server runs on `http://localhost:5000`

## API Endpoints

### Authentication
- POST `/api/auth/register` - User registration
- POST `/api/auth/login` - User login
- GET `/api/auth/me` - Get current user (Protected)
- PUT `/api/auth/updateprofile` - Update profile (Protected)

### Books
- GET `/api/books` - Get all books with filters
- GET `/api/books/:id` - Get book details
- POST `/api/books` - Add book (Admin only)
- PUT `/api/books/:id` - Update book (Admin only)
- DELETE `/api/books/:id` - Delete book (Admin only)

### Authors
- GET `/api/authors` - Get all authors
- POST `/api/authors` - Add author (Admin only)
- PUT `/api/authors/:id` - Update author (Admin only)
- DELETE `/api/authors/:id` - Delete author (Admin only)

### Genres
- GET `/api/genres` - Get all genres
- POST `/api/genres` - Add genre (Admin only)
- PUT `/api/genres/:id` - Update genre (Admin only)
- DELETE `/api/genres/:id` - Delete genre (Admin only)

### Borrowing
- POST `/api/borrowing/borrow` - Borrow book (Protected)
- POST `/api/borrowing/return` - Return book (Protected)
- GET `/api/borrowing/history` - Get borrowing history (Protected)
- GET `/api/borrowing/active` - Get active borrowings (Protected)
- POST `/api/borrowing/renew` - Renew borrowing (Protected)

### Reservations
- POST `/api/reservations/reserve` - Reserve book (Protected)
- DELETE `/api/reservations/:id` - Cancel reservation (Protected)
- GET `/api/reservations/user` - Get user reservations (Protected)
- GET `/api/reservations/book/:bookId` - Get book reservations (Admin only)

### Admin Dashboard
- GET `/api/admin/dashboard/stats` - Dashboard statistics (Admin only)
- GET `/api/admin/users/statistics` - User statistics (Admin only)
- GET `/api/admin/books/statistics` - Book statistics (Admin only)
- GET `/api/admin/activity-logs` - Activity logs (Admin only)
- GET `/api/admin/monthly-report` - Monthly report (Admin only)
