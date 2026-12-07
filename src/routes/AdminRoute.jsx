import { Navigate } from 'react-router-dom';

function AdminRoute({ children }) {
  const isAuthenticated = localStorage.getItem('isLoggedIn');
  const userRole = localStorage.getItem('userRole');

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (userRole !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default AdminRoute;