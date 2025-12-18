import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import UserOnlyRoute from './components/UserOnlyRoute';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import BookCatalog from './pages/BookCatalog';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ManageBooks from './pages/ManageBooks';
import Profile from './pages/Profile';

import './styles/Global.css';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* Public routes - but admin gets redirected */}
          <Route path="/" element={
            <UserOnlyRoute>
              <Home />
            </UserOnlyRoute>
          } />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Books catalog - Users only, Admin cannot browse */}
          <Route path="/books" element={
            <UserOnlyRoute>
              <BookCatalog />
            </UserOnlyRoute>
          } />
          
          {/* User dashboard - Users only */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <UserOnlyRoute>
                  <UserDashboard />
                </UserOnlyRoute>
              </PrivateRoute>
            }
          />
          
          {/* Admin routes - Admin only */}
          <Route
            path="/admin/dashboard"
            element={
              <PrivateRoute adminOnly={true}>
                <AdminDashboard />
              </PrivateRoute>
            }
          />
          
          <Route
            path="/admin/manage-books"
            element={
              <PrivateRoute adminOnly={true}>
                <ManageBooks />
              </PrivateRoute>
            }
          />
          
          {/* Profile route - for all logged in users */}
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
