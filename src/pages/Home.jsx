
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import EventCard from '../components/EventCard';

const events = [
    {
        id: 1,
        title: 'Tech Conference 2026',
        date: 'December 15, 2026',
        dateValue: '2026-12-15',
        location: 'Chennai',
        price: 499,
        category: 'Technology'
    },
    {
        id: 2,
        title: 'Music Festival',
        date: 'December 20, 2026',
        dateValue: '2026-12-20',
        location: 'Chennai',
        price: 799,
        category: 'Music'
    },
    {
        id: 3,
        title: 'Food Carnival',
        date: 'December 25, 2026',
        dateValue: '2026-12-25',
        location: 'Bangalore',
        price: 399,
        category: 'Food'
    },
    {
        id: 4,
        title: 'College Fest',
        date: 'December 30, 2026',
        dateValue: '2026-12-30',
        location: 'Coimbatore',
        price: 299,
        category: 'Education'
    }
];

function Home() {
    const navigate = useNavigate();

    const [search, setSearch] = useState('');
    const [city, setCity] = useState('All');
    const [eventDate, setEventDate] = useState('');

    const filteredEvents = events.filter((event) => {
        const matchesSearch =
            event.title.toLowerCase().includes(search.toLowerCase()) ||
            event.category.toLowerCase().includes(search.toLowerCase());

        const matchesCity =
            city === 'All' || event.location === city;

        const matchesDate =
            !eventDate || event.dateValue === eventDate;

        return matchesSearch && matchesCity && matchesDate;
    });

    return (
        <div className="home-page">

            <section className="hero-section">
                <div className="hero-content">
                    <span className="hero-tag">EXPERIENCE MORE. LIVE MORE.</span>

                    <h1>Book Your Tickets For Events!</h1>

                    <p>
                        Discover amazing events, concerts, festivals
                        and unforgettable experiences.
                    </p>

                    <div className="home-search-panel">
                        <h3>Find Your Next Experience</h3>

                        <div className="search-fields">
                            <div className="search-field">
                                <label>Search Events</label>
                                <input
                                    type="text"
                                    placeholder="Search concerts, festivals..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>

                            <div className="search-field">
                                <label>Select City</label>
                                <select
                                    value={city}
                                    onChange={(e) => setCity(e.target.value)}
                                >
                                    <option value="All">All Cities</option>
                                    <option value="Chennai">Chennai</option>
                                    <option value="Bangalore">Bangalore</option>
                                    <option value="Coimbatore">Coimbatore</option>
                                </select>
                            </div>

                            <div className="search-field">
                                <label>Select Date</label>
                                <input
                                    type="date"
                                    value={eventDate}
                                    onChange={(e) => setEventDate(e.target.value)}
                                />
                            </div>

                            <button
                                className="search-button"
                                onClick={() => document.getElementById('top-events')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                Search
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <section className="top-events-section" id="top-events">
                <div className="section-heading">
                    <div>
                        <span className="section-tag">DON'T MISS OUT</span>
                        <h2>Top Events on <span>EventHub</span></h2>
                    </div>

                    <Link to="/events" className="view-all-link">
                        View All Events →
                    </Link>
                </div>

                <div className="home-event-grid">
                    {filteredEvents.length > 0 ? (
                        filteredEvents.map((event) => (
                            <div className="home-event-card" key={event.id}>
                                <div className="event-card-top">
                                    <span>{event.category}</span>
                                    <span>₹{event.price}</span>
                                </div>

                                
                              <EventCard
                             title={event.title}
                             date={event.date}
                             location={event.location}
                             price={event.price}
                             onBook={() => navigate('/seats', {
                             state: { event }
                             })}
                                          />


                               
                            </div>
                        ))
                    ) : (
                        <p className="no-events">
                            No events found. Try another search.
                        </p>
                    )}
                </div>
            </section>

            <section className="about-section">
                <div>
                    <span className="section-tag">WELCOME TO EVENTHUB</span>
                    <h2>Your Next Great Experience Starts Here.</h2>
                </div>

                <p>
                    Whether you're looking for live music, technology
                    conferences, food festivals or college celebrations,
                    EventHub helps you discover exciting events and explore
                    your next experience.
                </p>
            </section>

            <footer className="home-footer">
                <h2>EventHub</h2>
                <p>Discover. Book. Experience.</p>

                <div className="footer-links">
                    <Link to="/">Home</Link>
                    <Link to="/events">Events</Link>
                    <Link to="/login">Login</Link>
                    <Link to="/signup">Sign Up</Link>
                </div>

                <p className="copyright">
                    © 2026 EventHub. All rights reserved.
                </p>
            </footer>

        </div>
    );
}

export default Home;
