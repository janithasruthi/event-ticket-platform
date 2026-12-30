
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { sanitizeInput } from '../utils/sanitize';
import api from '../Service/api';
import './AdminDashboard.css';

function AdminDashboard() {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const [eventData, setEventData] = useState({
        title: '',
        description: '',
        date: '',
        location: '',
        price: '',
        totalTickets: '',
        availableTickets: '',
        category: 'Technology'
    });

    const [createdEvent, setCreatedEvent] = useState(null);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setEventData(prev => ({
            ...prev,
            [name]: name === 'price' ||
                    name === 'totalTickets' ||
                    name === 'availableTickets' ||
                    name === 'date' ||
                    name === 'category'
                ? value
                : sanitizeInput(value)
        }));

        setMessage('');
        setCreatedEvent(null);
    };

    const handleCreateEvent = async (e) => {
        e.preventDefault();

        if (
            !eventData.title.trim() ||
            !eventData.description.trim() ||
            !eventData.date ||
            !eventData.location.trim() ||
            eventData.price === '' ||
            eventData.totalTickets === '' ||
            eventData.availableTickets === ''
        ) {
            setMessage('Please fill all event details!');
            return;
        }

        const price = Number(eventData.price);
        const totalTickets = Number(eventData.totalTickets);
        const availableTickets = Number(eventData.availableTickets);

        if (
            !Number.isFinite(price) ||
            price < 0 ||
            price > 100000 ||
            !Number.isInteger(totalTickets) ||
            totalTickets < 1 ||
            totalTickets > 10000 ||
            !Number.isInteger(availableTickets) ||
            availableTickets < 0 ||
            availableTickets > totalTickets
        ) {
            setMessage('Please enter valid price and ticket quantities.');
            return;
        }

        try {
            setLoading(true);
            setMessage('');

            const payload = {
                ...eventData,
                price,
                totalTickets,
                availableTickets
            };

            const response = await api.post('/events', payload);

            setCreatedEvent(response.data.data);
            setMessage('Event created successfully!');

            setEventData({
                title: '',
                description: '',
                date: '',
                location: '',
                price: '',
                totalTickets: '',
                availableTickets: '',
                category: 'Technology'
            });

        } catch (error) {
            console.error('Event creation failed:', error);

            setMessage(
                error.response?.data?.message ||
                'Unable to create event. Please try again.'
            );
        } finally {
            setLoading(false);
        }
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
                            required
                        />

                        <textarea
                            name="description"
                            placeholder="Event Description"
                            value={eventData.description}
                            onChange={handleChange}
                            required
                        />

                        <label>Event Date</label>
                        <input
                            type="date"
                            name="date"
                            value={eventData.date}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="location"
                            placeholder="Event Location"
                            value={eventData.location}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="number"
                            name="price"
                            placeholder="Ticket Price"
                            min="0"
                            max="100000"
                            value={eventData.price}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="number"
                            name="totalTickets"
                            placeholder="Total Tickets"
                            min="1"
                            max="10000"
                            value={eventData.totalTickets}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="number"
                            name="availableTickets"
                            placeholder="Available Tickets"
                            min="0"
                            max="10000"
                            value={eventData.availableTickets}
                            onChange={handleChange}
                            required
                        />

                        <select
                            name="category"
                            value={eventData.category}
                            onChange={handleChange}
                        >
                            <option value="Technology">Technology</option>
                            <option value="Music">Music</option>
                            <option value="Food">Food</option>
                            <option value="Education">Education</option>
                        </select>

                        <button
                            type="submit"
                            className="admin-create-button"
                            disabled={loading}
                        >
                            {loading ? 'Creating...' : 'Create Event'}
                        </button>
                    </form>

                    {message && (
                        <p className="admin-message">
                            {message}
                        </p>
                    )}

                    <div className="admin-preview">
                        <h3>Event Preview</h3>
                        <h4>{eventData.title || 'Your Event Title'}</h4>
                        <p>{eventData.description || 'Your event description will appear here.'}</p>
                        <p>📍 {eventData.location || 'Event Location'}</p>
                        <p>Category: {eventData.category}</p>
                    </div>

                    {createdEvent && (
                        <div className="admin-created-event">
                            <h3>Created Event</h3>
                            <h4>{createdEvent.title}</h4>
                            <p>{createdEvent.description}</p>
                            <p>📍 {createdEvent.location}</p>
                            <p>Price: ₹{createdEvent.price}</p>
                            <p>Available Tickets: {createdEvent.availableTickets}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;
