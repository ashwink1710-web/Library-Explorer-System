# 📚 Library Management System

A full-stack web application for managing library operations including book cataloging, user management, and borrowing system.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)

---

## ✨ Features

### User Features
- 🔐 **Authentication** - Secure login and registration
- 📖 **Browse Catalog** - Search and filter books by genre, author, or title
- 📚 **Borrow Books** - Borrow books with customizable duration (7-30 days)
- ⭐ **Rate & Review** - Rate books and provide feedback on return
- 👤 **Profile Management** - View borrowing history and account details

### Admin Features
- 📊 **Dashboard** - Overview of library statistics
- ➕ **Book Management** - Add, edit, and remove books
- 👥 **User Management** - Manage library members
- 📈 **Reports** - Track borrowing patterns and overdue books

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 18, React Router v6, Axios, CSS3 |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB with Mongoose ODM |
| **Authentication** | JWT (JSON Web Tokens), bcryptjs |

---

## 📁 Project Structure

```
library/
├── backend/
│   ├── controllers/     # Route handlers
│   ├── middleware/      # Auth & validation middleware
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API routes
│   ├── server.js        # Entry point
│   └── seedBooks.js     # Database seeder
│
├── frontend/
│   ├── public/          # Static assets
│   └── src/
│       ├── components/  # Reusable components
│       ├── context/     # React context (Auth)
│       ├── pages/       # Page components
│       ├── services/    # API services
│       └── styles/      # CSS files
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v14 or higher)
- **MongoDB** (local or Atlas)
- **npm** or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/library-management-system.git
   cd library-management-system
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Configure environment variables**
   
   Create `.env` file in the `backend` folder:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/library_management
   JWT_SECRET=your_jwt_secret_key
   ```

5. **Seed the database** (optional)
   ```bash
   cd backend
   node seedBooks.js
   ```

### Running the Application

1. **Start MongoDB** (if running locally)
   ```bash
   mongod
   ```

2. **Start the backend server**
   ```bash
   cd backend
   npm start
   ```

3. **Start the frontend** (in a new terminal)
   ```bash
   cd frontend
   npm start
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

---

## 🔑 Default Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@library.com | admin123456 |
| User | user@library.com | user123456 |

---

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | User login |
| GET | `/api/auth/me` | Get current user |

### Books
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books` | Get all books |
| GET | `/api/books/:id` | Get single book |
| POST | `/api/books` | Add new book (Admin) |
| PUT | `/api/books/:id` | Update book (Admin) |
| DELETE | `/api/books/:id` | Delete book (Admin) |

### Borrowings
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/borrowings/borrow/:bookId` | Borrow a book |
| PUT | `/api/borrowings/return/:id` | Return a book |
| GET | `/api/borrowings/my-borrowings` | Get user's borrowings |

---

## 📸 Screenshots

### Home Page
Netflix-inspired dark theme with featured books and categories.

### Book Catalog
Grid layout with search, filter, and sort functionality.

### Book Details Modal
View book information and borrow with customizable duration.

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Ashwin K**

---

<p align="center">
  Made with ❤️ using MERN Stack
</p>
