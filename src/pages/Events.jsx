
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EventCard from '../components/EventCard';
import PaginationControls from '../components/PaginationControls';
import './Events.css';

const events = [
    {
        id: 1,
        title: 'Tech Conference 2026',
        date: 'December 15, 2026',
        location: 'Chennai',
        price: 499,
        category: 'Technology'
    },
    {
        id: 2,
        title: 'Music Festival',
        date: 'December 20, 2026',
        location: 'Chennai',
        price: 799,
        category: 'Music'
    },
    {
        id: 3,
        title: 'Food Carnival',
        date: 'December 25, 2026',
        location: 'Bangalore',
        price: 399,
        category: 'Food'
    },
    {
        id: 4,
        title: 'College Fest',
        date: 'December 30, 2026',
        location: 'Coimbatore',
        price: 299,
        category: 'Education'
    }
];

function Events() {
    const navigate = useNavigate();

    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);

    const eventsPerPage = 2;

    const filteredEvents = events.filter((event) => {
        const matchesSearch = event.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            category === 'All' || event.category === category;

        return matchesSearch && matchesCategory;
    });

    const totalPages = Math.ceil(
        filteredEvents.length / eventsPerPage
    );

    const startIndex = (currentPage - 1) * eventsPerPage;

    const currentEvents = filteredEvents.slice(
        startIndex,
        startIndex + eventsPerPage
    );

    return (
        <div className="event-directory-page">

            <div className="directory-heading">
                <span className="directory-tag">DISCOVER EXPERIENCES</span>
                <h1>Event Directory</h1>
                <p>Find events, explore experiences and make memories.</p>
            </div>

            <div className="directory-toolbar">
                <input
                    type="text"
                    placeholder="Search events..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setCurrentPage(1);
                    }}
                />

                <select
                    value={category}
                    onChange={(e) => {
                        setCategory(e.target.value);
                        setCurrentPage(1);
                    }}
                >
                    <option value="All">All Categories</option>
                    <option value="Technology">Technology</option>
                    <option value="Music">Music</option>
                    <option value="Food">Food</option>
                    <option value="Education">Education</option>
                </select>
            </div>

            <div className="directory-results">
                <h2>Explore Events</h2>
                <span>{filteredEvents.length} events found</span>
            </div>

            <div className="event-list">
                {currentEvents.length > 0 ? (
                    currentEvents.map((event) => (
                        <div className="directory-event-card" key={event.id}>
                            <div className="directory-card-top">
                                <span className="directory-category">
                                    {event.category}
                                </span>
                                <span className="directory-price">
                                    ₹{event.price}
                                </span>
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
                    <p className="directory-empty">
                        No events found. Try another search.
                    </p>
                )}
            </div>

            {totalPages > 0 && (
                <div className="directory-pagination">
                    <PaginationControls
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                </div>
            )}

        </div>
    );
}

export default Events;
