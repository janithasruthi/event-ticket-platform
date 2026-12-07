import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
  const isAuthenticated = localStorage.getItem('isLoggedIn');

  console.log("ProtectedRoute checking:", isAuthenticated);

  if (isAuthenticated !== 'true') {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;