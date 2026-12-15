function EventCard({ title, date, location, price, onBook }) {
    return (
        <div className="event-card">
            <h2>{title}</h2>
            <p>{date}</p>
            <p>{location}</p>
            <p>₹{price}</p>

            <button
                className="book-ticket-button"
                onClick={onBook}
            >
                Book Tickets
            </button>
        </div>
    );
}

export default EventCard;