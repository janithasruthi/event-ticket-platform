
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

function Navbar() {
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand">
                EventHub
            </Link>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/events">Events</Link>

                {isAuthenticated ? (
                    <>
                        <Link to="/my-tickets">My Tickets</Link>

                        {user?.role === 'admin' && (
                            <Link to="/admin">Admin Dashboard</Link>
                        )}

                        <span className="welcome-user">
                            Welcome, {user?.name}
                        </span>

                        <button
                            className="logout-button"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/signup" className="signup-nav-button">
                            Sign Up
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
