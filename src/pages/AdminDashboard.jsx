
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { sanitizeInput } from '../utils/sanitize';
import './AdminDashboard.css';

function AdminDashboard() {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const [eventData, setEventData] = useState({
        title: '',
        description: '',
        location: ''
    });

    const [createdEvent, setCreatedEvent] = useState(null);
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;

        setEventData(prev => ({
            ...prev,
            [name]: sanitizeInput(value)
        }));

        setMessage('');
        setCreatedEvent(null);
    };

    const handleCreateEvent = (e) => {
        e.preventDefault();

        if (
            !eventData.title.trim() ||
            !eventData.description.trim() ||
            !eventData.location.trim()
        ) {
            setMessage('Please fill all event details!');
            setCreatedEvent(null);
            return;
        }

        setCreatedEvent({ ...eventData });
        setMessage('Event created successfully! (Demo)');
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="admin-page">
            <div className="admin-card">

                <div className="admin-header">
                    <button
                        className="admin-logout-button"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>

                <div className="admin-avatar">
                    <span>👨‍💼</span>
                </div>

                <div className="admin-content">

                    <h2>Admin Dashboard</h2>

                    <p className="admin-subtitle">
                        Manage Your Events
                    </p>

                    <form
                        className="admin-form"
                        onSubmit={handleCreateEvent}
                    >
                        <input
                            name="title"
                            placeholder="Event Title"
                            value={eventData.title}
                            onChange={handleChange}
                        />

                        <textarea
                            name="description"
                            placeholder="Event Description"
                            value={eventData.description}
                            onChange={handleChange}
                        />

                        <input
                            name="location"
                            placeholder="Event Location"
                            value={eventData.location}
                            onChange={handleChange}
                        />

                        <button
                            type="submit"
                            className="admin-create-button"
                        >
                            Create Event
                        </button>
                    </form>

                    {message && (
                        <p className="admin-message">
                            {message}
                        </p>
                    )}

                    <div className="admin-preview">
                        <h3>Event Preview</h3>

                        <h4>
                            {eventData.title || 'Your Event Title'}
                        </h4>

                        <p>
                            {eventData.description ||
                                'Your event description will appear here.'}
                        </p>

                        <p>
                            📍 {eventData.location || 'Event Location'}
                        </p>
                    </div>

                    {createdEvent && (
                        <div className="admin-created-event">
                            <h3>Created Event (Demo)</h3>
                            <h4>{createdEvent.title}</h4>
                            <p>{createdEvent.description}</p>
                            <p>📍 {createdEvent.location}</p>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;
