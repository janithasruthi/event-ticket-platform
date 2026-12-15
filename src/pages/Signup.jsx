
import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Signup.css';

function Signup() {
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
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

        alert('Signup form demo completed! Backend registration is not connected yet.');
    };

    return (
        <div className="signup-page">
            <div className="signup-card">

                <div className="signup-header"></div>

                <div className="signup-avatar">
                    <span>👤</span>
                </div>

                <div className="signup-content">
                    <h2>Sign Up</h2>

                    <form onSubmit={handleSubmit}>
                        <input
                            type="text"
                            name="name"
                            placeholder="Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <div className="password-wrapper">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                minLength={6}
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? '🙈' : '👁'}
                            </button>
                        </div>

                        <button type="submit" className="signup-button">
                            Continue
                        </button>
                    </form>

                    <p className="signin-text">
                        I'm already a member?{' '}
                        <Link to="/login">Sign In</Link>
                    </p>
                </div>

            </div>
        </div>
    );
}

export default Signup;
