
import { useLocation, useNavigate } from 'react-router-dom';

function MyTickets() {
    const location = useLocation();
    const navigate = useNavigate();

    const booking = location.state;

    if (!booking || !booking.event) {
        return (
            <div style={{ padding: '30px', textAlign: 'center' }}>
                <h2>No Tickets Booked Yet</h2>
                <p>Your booked tickets will appear here.</p>
                <button onClick={() => navigate('/events')}>
                    Explore Events
                </button>
            </div>
        );
    }

    const { event, seats, total, paymentMethod } = booking;

    return (
        <div style={{ padding: '30px' }}>
            <h1>My Tickets</h1>

            <div style={{
                maxWidth: '450px',
                margin: '20px auto',
                padding: '25px',
                border: '1px solid #ddd',
                borderRadius: '12px',
                boxShadow: '0 5px 15px rgba(0,0,0,0.08)'
            }}>
                <h2>🎟️ {event.title}</h2>

                <p><strong>Date:</strong> {event.date}</p>
                <p><strong>Location:</strong> {event.location}</p>
                <p><strong>Seats:</strong> {seats.join(', ')}</p>
                <p><strong>Tickets:</strong> {seats.length}</p>
                <p><strong>Payment Method:</strong> {paymentMethod}</p>

                <h3>Total Paid: ₹{total}</h3>

                <p style={{ color: 'green', fontWeight: 'bold' }}>
                    ✓ Booking Confirmed (Demo)
                </p>
            </div>

            <div style={{ textAlign: 'center' }}>
                <button onClick={() => navigate('/events')}>
                    Explore More Events
                </button>
            </div>
        </div>
    );
}

export default MyTickets;
