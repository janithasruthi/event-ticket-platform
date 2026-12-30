
import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import api from '../Service/api';
import './Payment.css';

function Payment() {
    const location = useLocation();
    const navigate = useNavigate();

    const { event, seats, total } = location.state || {};

    const [paymentMethod, setPaymentMethod] = useState('UPI');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    if (!event || !seats || seats.length === 0) {
        return (
            <div className="payment-page">
                <div className="payment-card">
                    <div className="payment-header"></div>
                    <div className="payment-content">
                        <h2>Booking Details Not Found</h2>
                        <button
                            className="payment-button"
                            onClick={() => navigate('/events')}
                        >
                            Browse Events
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const handlePayment = async () => {
        if (!event._id) {
            setError('Invalid event ID. Please select the event again.');
            return;
        }

        try {
            setLoading(true);
            setError('');

            const response = await api.post('/bookings', {
                event_id: event._id,
                quantity: seats.length
            });

            if (response.data.success) {
                navigate('/my-tickets');
            }
        } catch (err) {
            console.error('Booking failed:', err);

            setError(
                err.response?.data?.message ||
                'Booking failed. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="payment-page">
            <div className="payment-card">

                <div className="payment-header"></div>

                <div className="payment-avatar">
                    <span>💳</span>
                </div>

                <div className="payment-content">
                    <h2>Payment Details</h2>

                    <div className="payment-summary">
                        <p><strong>Event:</strong> {event.title}</p>
                        <p><strong>Seats:</strong> {seats.join(', ')}</p>
                        <p><strong>Tickets:</strong> {seats.length}</p>
                        <p><strong>Total Amount:</strong> ₹{total}</p>
                    </div>

                    <h3>Select Payment Method</h3>

                    <div className="payment-options">
                        {[
                            'UPI',
                            'Google Pay',
                            'PhonePe',
                            'Paytm',
                            'Net Banking'
                        ].map(method => (
                            <label className="payment-option" key={method}>
                                <input
                                    type="radio"
                                    name="payment"
                                    value={method}
                                    checked={paymentMethod === method}
                                    onChange={() => setPaymentMethod(method)}
                                />
                                {method}
                            </label>
                        ))}
                    </div>

                    {error && (
                        <p style={{ color: 'red' }}>{error}</p>
                    )}

                    <button
                        className="payment-button"
                        onClick={handlePayment}
                        disabled={loading}
                    >
                        {loading ? 'Processing...' : `Confirm Booking – ₹${total}`}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Payment;
