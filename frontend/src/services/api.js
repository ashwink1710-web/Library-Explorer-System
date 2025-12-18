import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ERR_NETWORK') {
      error.response = {
        data: { message: 'Cannot connect to server. Please make sure the backend is running.' }
      };
    }
    return Promise.reject(error);
  }
);

export const authService = {
  register: (userData) => apiClient.post('/auth/register', userData),
  login: (credentials) => apiClient.post('/auth/login', credentials),
  getMe: () => apiClient.get('/auth/me'),
  updateProfile: (data) => apiClient.put('/auth/updateprofile', data),
  getUsers: () => apiClient.get('/auth/users'),
  deleteUser: (id) => apiClient.delete(`/auth/users/${id}`),
};

export const bookService = {
  getBooks: (params) => apiClient.get('/books', { params }),
  getBook: (id) => apiClient.get(`/books/${id}`),
  addBook: (data) => apiClient.post('/books', data),
  updateBook: (id, data) => apiClient.put(`/books/${id}`, data),
  deleteBook: (id) => apiClient.delete(`/books/${id}`),
  getBooksByAuthor: (authorId) => apiClient.get(`/books/author/${authorId}`),
  getBooksByGenre: (genreId) => apiClient.get(`/books/genre/${genreId}`),
  getTrending: () => apiClient.get('/books/trending'),
  getNewArrivals: () => apiClient.get('/books/new-arrivals'),
  getTopRated: () => apiClient.get('/books/top-rated'),
  getBookReviews: (id) => apiClient.get(`/books/${id}/reviews`),
};

export const wishlistService = {
  getWishlist: () => apiClient.get('/wishlist'),
  addToWishlist: (bookId) => apiClient.post('/wishlist/add', { bookId }),
  removeFromWishlist: (bookId) => apiClient.delete(`/wishlist/remove/${bookId}`),
  checkWishlist: (bookId) => apiClient.get(`/wishlist/check/${bookId}`),
};

export const authorService = {
  getAuthors: () => apiClient.get('/authors'),
  addAuthor: (data) => apiClient.post('/authors', data),
  updateAuthor: (id, data) => apiClient.put(`/authors/${id}`, data),
  deleteAuthor: (id) => apiClient.delete(`/authors/${id}`),
};

export const genreService = {
  getGenres: () => apiClient.get('/genres'),
  addGenre: (data) => apiClient.post('/genres', data),
  updateGenre: (id, data) => apiClient.put(`/genres/${id}`, data),
  deleteGenre: (id) => apiClient.delete(`/genres/${id}`),
};

export const borrowingService = {
  borrowBook: (bookId, days) => apiClient.post('/borrowing/borrow', { bookId, days }),
  returnBook: (borrowingId, rating, feedback) => apiClient.post('/borrowing/return', { borrowingId, rating, feedback }),
  getHistory: () => apiClient.get('/borrowing/history'),
  getActive: () => apiClient.get('/borrowing/active'),
  renewBorrowing: (borrowingId) => apiClient.post('/borrowing/renew', { borrowingId }),
};

export const reservationService = {
  reserve: (bookId) => apiClient.post('/reservations/reserve', { bookId }),
  cancel: (id) => apiClient.delete(`/reservations/${id}`),
  getUserReservations: () => apiClient.get('/reservations/user'),
  getBookReservations: (bookId) => apiClient.get(`/reservations/book/${bookId}`),
};

export const adminService = {
  getDashboardStats: () => apiClient.get('/admin/dashboard/stats'),
  getUserStats: () => apiClient.get('/admin/users/statistics'),
  getBookStats: () => apiClient.get('/admin/books/statistics'),
  getActivityLogs: (params) => apiClient.get('/admin/activity-logs', { params }),
  getMonthlyReport: (params) => apiClient.get('/admin/monthly-report', { params }),
};

export default apiClient;
