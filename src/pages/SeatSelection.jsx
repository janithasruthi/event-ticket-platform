
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function SeatSelection() {
    const navigate = useNavigate();
    const location = useLocation();

    const event = location.state?.event || {
        title: 'Tech Conference 2026',
        date: 'December 15, 2026',
        location: 'Chennai',
        price: 499
    };

    const rows = {
        A: 8,
        B: 8,
        C: 8,
        D: 6
    };

    const bookedSeats = ['A3', 'B6', 'C2', 'D5'];

    const [selectedSeats, setSelectedSeats] = useState([]);

    const handleSeatClick = (seat) => {
        if (bookedSeats.includes(seat)) return;

        setSelectedSeats((prev) =>
            prev.includes(seat)
                ? prev.filter((item) => item !== seat)
                : [...prev, seat]
        );
    };

    const getSeatStyle = (seat) => {
        if (bookedSeats.includes(seat)) {
            return { backgroundColor: '#e74c3c', color: 'white' };
        }

        if (selectedSeats.includes(seat)) {
            return { backgroundColor: '#3498db', color: 'white' };
        }

        return { backgroundColor: '#d5f5e3', color: '#166534' };
    };

    return (
        <div style={{ padding: '30px', textAlign: 'center' }}>
            <h1>Select Your Seats</h1>

            <h2>{event.title}</h2>
            <p>{event.date} | {event.location}</p>
            <p>Ticket Price: ₹{event.price}</p>

            <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '20px',
                margin: '25px 0'
            }}>
                <span>🟩 Available</span>
                <span>🟥 Booked</span>
                <span>🟦 Selected</span>
            </div>

            <div style={{
                maxWidth: '450px',
                margin: 'auto',
                padding: '20px',
                background: '#f5f5f5',
                borderRadius: '12px'
            }}>
                <h3>STAGE</h3>

                {Object.entries(rows).map(([row, count]) => (
                    <div key={row} style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: '8px',
                        margin: '15px 0'
                    }}>
                        <strong>{row}</strong>

                        {Array.from({ length: count }, (_, index) => {
                            const seat = `${row}${index + 1}`;

                            return (
                                <button
                                    key={seat}
                                    onClick={() => handleSeatClick(seat)}
                                    disabled={bookedSeats.includes(seat)}
                                    style={{
                                        width: '36px',
                                        height: '36px',
                                        border: 'none',
                                        borderRadius: '6px',
                                        cursor: bookedSeats.includes(seat)
                                            ? 'not-allowed'
                                            : 'pointer',
                                        ...getSeatStyle(seat)
                                    }}
                                >
                                    {index + 1}
                                </button>
                            );
                        })}
                    </div>
                ))}
            </div>

            <h3>Selected Seats: {selectedSeats.join(', ') || 'None'}</h3>
            <h3>Total: ₹{selectedSeats.length * event.price}</h3>

            <button
                disabled={selectedSeats.length === 0}
                onClick={() => navigate('/checkout', {
                    state: {
                        event,
                        seats: selectedSeats
                    }
                })}
                style={{
                    marginTop: '15px',
                    padding: '12px 25px',
                    background: selectedSeats.length > 0 ? '#e84375' : '#aaa',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: selectedSeats.length > 0 ? 'pointer' : 'not-allowed'
                }}
            >
                Continue to Checkout
            </button>
        </div>
    );
}

export default SeatSelection;
