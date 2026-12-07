import { Routes, Route, Link } from 'react-router-dom';
import ProtectedRoute from './routes/ProtectedRoute';
import AdminRoute from './routes/AdminRoute';
import Home from './pages/Home';
import Events from './pages/Events';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Checkout from './pages/Checkout';
import MyTickets from './pages/MyTickets';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link> |
        <Link to="/events">Events</Link> |
        <Link to="/login">Login</Link> |
        <Link to="/signup">Signup</Link> |
        <Link to="/checkout">Checkout</Link> |
        <Link to="/my-tickets">My Tickets</Link> |
        <Link to="/admin">Admin</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      
      <Route
  path="/checkout"
  element={
    <ProtectedRoute>
      <Checkout />
    </ProtectedRoute>
  }
/>

<Route
  path="/my-tickets"
  element={
    <ProtectedRoute>
      <MyTickets />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin"
  element={
    <AdminRoute>
      <AdminDashboard />
    </AdminRoute>
  }
/>
</Routes>
    </>
  );
}

export default App;