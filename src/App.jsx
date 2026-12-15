
import { Routes, Route, Link } from 'react-router-dom';

import ProtectedRoute from './routes/ProtectedRoute';
import AdminRoute from './routes/AdminRoute';
import SeatSelection from './pages/SeatSelection';
import Home from './pages/Home';
import Events from './pages/Events';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Checkout from './pages/Checkout';
import MyTickets from './pages/MyTickets';
import AdminDashboard from './pages/AdminDashboard';
import Payment from './pages/Payment';

function App() {
    return (
        <>
            <nav className="main-navigation">
                <Link to="/">Home</Link>
                <Link to="/events">Events</Link>
                <Link to="/signup">Signup</Link>
                <Link to="/login">Login</Link>
                
                <Link to="/my-tickets">My Tickets</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/events" element={<Events />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />git diff --check
                <Route path="/seats" element={<SeatSelection />} />
                <Route path="/payment" element={<Payment />} />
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
