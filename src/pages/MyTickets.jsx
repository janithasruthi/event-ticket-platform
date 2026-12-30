
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../Service/api';

function MyTickets() {
    const navigate = useNavigate();

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const response = await api.get('/bookings/my');
                setBookings(response.data.data);
            } catch (err) {
                console.error('Failed to fetch bookings:', err);
                setError('Unable to load your tickets. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, []);

    if (loading) {
        return <h2 style={{ textAlign: 'center' }}>Loading tickets...</h2>;
    }

    if (error) {
        return <h2 style={{ textAlign: 'center' }}>{error}</h2>;
    }

    return (
        <div style={{ padding: '30px' }}>
            <h1>My Tickets</h1>

            {bookings.length === 0 ? (
                <div style={{ textAlign: 'center' }}>
                    <h2>No Tickets Booked Yet</h2>
                    <button onClick={() => navigate('/events')}>
                        Explore Events
                    </button>
                </div>
            ) : (
                bookings.map((booking) => (
                    <div
                        key={booking.id}
                        style={{
                            maxWidth: '450px',
                            margin: '20px auto',
                            padding: '25px',
                            border: '1px solid #ddd',
                            borderRadius: '12px',
                            boxShadow: '0 5px 15px rgba(0,0,0,0.08)'
                        }}
                    >
                        <h2>
                            {booking.event?.title || 'Event details unavailable'}
                        </h2>

                        {booking.event && (
                            <>
                                <p>
                                    <strong>Date:</strong>{' '}
                                    {new Date(booking.event.date).toLocaleDateString()}
                                </p>
                                <p>
                                    <strong>Location:</strong>{' '}
                                    {booking.event.location}
                                </p>
                            </>
                        )}

                        <p><strong>Booking ID:</strong> {booking.id}</p>
                        <p><strong>Tickets:</strong> {booking.quantity}</p>
                        <p><strong>Total Paid:</strong> ₹{booking.total_amount}</p>
                        <p><strong>Status:</strong> {booking.status}</p>
                    </div>
                ))
            )}

            <div style={{ textAlign: 'center' }}>
                <button onClick={() => navigate('/events')}>
                    Explore More Events
                </button>
            </div>
        </div>
    );
}

export default MyTickets;
