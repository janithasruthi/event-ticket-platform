
import { useLocation, useNavigate } from 'react-router-dom';
import './Checkout.css';

function Checkout() {
    const location = useLocation();
    const navigate = useNavigate();

    const event = location.state?.event;
    const seats = location.state?.seats || [];

    if (!event || seats.length === 0) {
        return (
            <div className="checkout-page">
                <div className="checkout-card">
                    <div className="checkout-header"></div>
                    <div className="checkout-content">
                        <h2>No Booking Details Found</h2>
                        <button
                            className="checkout-button"
                            onClick={() => navigate('/events')}
                        >
                            Browse Events
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const total = seats.length * event.price;

    return (
        <div className="checkout-page">
            <div className="checkout-card">

                <div className="checkout-header"></div>

                <div className="checkout-avatar">
                    <span>🎟️</span>
                </div>

                <div className="checkout-content">
                    <h2>Booking Summary</h2>

                    <div className="checkout-details">
                        <p><strong>Event:</strong> {event.title}</p>
                        <p><strong>Date:</strong> {event.date}</p>
                        <p><strong>Location:</strong> {event.location}</p>
                        <p><strong>Selected Seats:</strong> {seats.join(', ')}</p>
                        <p><strong>Tickets:</strong> {seats.length}</p>
                        <p><strong>Price per Ticket:</strong> ₹{event.price}</p>
                    </div>

                    <h3 className="checkout-total">
                        Total: ₹{total}
                    </h3>

                    <button
                        className="checkout-button"
                        onClick={() =>
                            navigate('/payment', {
                                state: { event, seats, total }
                            })
                        }
                    >
                        Proceed to Payment
                    </button>
                </div>

            </div>
        </div>
    );
}

export default Checkout;
