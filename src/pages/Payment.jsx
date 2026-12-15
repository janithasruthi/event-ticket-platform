
import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './Payment.css';

function Payment() {
    const location = useLocation();
    const navigate = useNavigate();

    const { event, seats, total } = location.state || {};
    const [paymentMethod, setPaymentMethod] = useState('UPI');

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

    const handlePayment = () => {
        navigate('/my-tickets', {
            state: {
                event,
                seats,
                total,
                paymentMethod
            }
        });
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

                    <button
                        className="payment-button"
                        onClick={handlePayment}
                    >
                        Pay Now ₹{total}
                    </button>
                </div>

            </div>
        </div>
    );
}

export default Payment;
