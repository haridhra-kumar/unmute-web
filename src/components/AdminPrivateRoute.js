import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminPrivateRoute = ({ children }) => {
  const { user } = useAuth();
  console.log('AdminPrivateRoute user:', user);
  if (!user) return <Navigate to="/admin-login" replace />;
  if (user.role !== 'admin') return <div className="text-center py-10 text-xl text-[#d32f2f]">Not authorized</div>;
  return children;
};

export default AdminPrivateRoute; 