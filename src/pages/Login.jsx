
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                'http://localhost:5000/api/auth/login',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        email: formData.email.trim().toLowerCase(),
                        password: formData.password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || 'Login failed');
                return;
            }

            const loggedInUser = {
                ...data.user,
                role: data.user.email === 'admin@eventhub.com'
                    ? 'admin'
                    : 'user'
            };

            login(loggedInUser, data.token);

            alert('Login Successful!');

            if (loggedInUser.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/');
            }

        } catch (error) {
            console.error('Login error:', error);
            alert('Unable to connect to server. Please try again.');
        }
    };

    return (
        <div className="login-page">
            <div className="login-card">

                <div className="login-header"></div>

                <div className="login-avatar">
                    <span>👤</span>
                </div>

                <div className="login-content">
                    <h2>Log In</h2>

                    <form onSubmit={handleSubmit}>
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <div className="login-password-wrapper">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />

                            <button
                                type="button"
                                className="login-password-toggle"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                            >
                                {showPassword ? '🙈' : '👁'}
                            </button>
                        </div>

                        <button
                            type="submit"
                            className="login-button"
                        >
                            Sign In
                        </button>
                    </form>

                    <p className="login-text">
                        Don't have an account?{' '}
                        <Link to="/signup">Sign Up</Link>
                    </p>
                </div>

            </div>
        </div>
    );
}

export default Login;
