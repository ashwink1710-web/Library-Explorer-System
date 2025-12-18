import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// This route blocks admin users and redirects them to admin dashboard
const UserOnlyRoute = ({ children }) => {
  const { isAuthenticated, isAdmin } = useAuth();

  // If user is admin, redirect to admin manage books page
  if (isAuthenticated && isAdmin) {
    return <Navigate to="/admin/manage-books" />;
  }

  return children;
};

export default UserOnlyRoute;
