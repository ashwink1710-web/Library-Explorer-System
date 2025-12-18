# Library Management System - Frontend

React-based frontend for the library management system.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file with:
```
REACT_APP_API_URL=http://localhost:5000/api
```

3. Start the development server:
```bash
npm start
```

Frontend runs on `http://localhost:3000`

## Features

- User authentication (Register/Login)
- Browse and search books
- Borrow and return books
- Reserve books
- View borrowing history
- User dashboard
- Admin dashboard with analytics
- Responsive UI

## Project Structure

```
src/
├── components/      # Reusable components
├── pages/          # Page components
├── context/        # React context (Auth)
├── services/       # API services
├── styles/         # CSS files
├── utils/          # Utility functions
└── App.js          # Main app component
```

## Available Pages

- `/` - Home page
- `/login` - User login
- `/register` - User registration
- `/books` - Book catalog
- `/dashboard` - User dashboard
- `/admin/dashboard` - Admin dashboard
