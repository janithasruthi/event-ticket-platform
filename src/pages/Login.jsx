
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

    const handleSubmit = (e) => {
        e.preventDefault();

        const normalizedEmail = formData.email.trim().toLowerCase();

        const userRole =
            normalizedEmail === 'admin@eventhub.com'
                ? 'admin'
                : 'user';

        const demoUser = {
            name: normalizedEmail.split('@')[0],
            email: normalizedEmail,
            role: userRole
        };

        const demoToken = 'demo-auth-token';

        console.log('Demo Login User:', demoUser);

        login(demoUser, demoToken);

        alert('Demo Login Successful!');

        if (userRole === 'admin') {
            navigate('/admin');
        } else {
            navigate('/');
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
