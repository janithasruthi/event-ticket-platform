
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import EventCard from '../components/EventCard';
import PaginationControls from '../components/PaginationControls';
import { getEvents } from '../Service/eventService';
import './Events.css';

function Events() {
    const navigate = useNavigate();

    const [events, setEvents] = useState([]);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalEvents, setTotalEvents] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const eventsPerPage = 2;

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                setLoading(true);

                const response = await getEvents(
                    currentPage,
                    eventsPerPage
                );

                setEvents(response.data || []);
                setTotalPages(response.totalPages || 1);
                setTotalEvents(response.totalEvents || 0);
                setError('');
            } catch (err) {
                console.error('Error fetching events:', err);
                setError('Unable to load events. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, [currentPage]);

    const filteredEvents = events.filter((event) => {
        const matchesSearch = event.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            category === 'All' || event.category === category;

        return matchesSearch && matchesCategory;
    });

    const formatDate = (date) => {
        const parsedDate = new Date(date);

        if (isNaN(parsedDate.getTime())) {
            return date;
        }

        return parsedDate.toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        });
    };

    return (
        <div className="event-directory-page">

            <div className="directory-heading">
                <span className="directory-tag">
                    DISCOVER EXPERIENCES
                </span>

                <h1>Event Directory</h1>

                <p>
                    Find events, explore experiences and make memories.
                </p>
            </div>

            <div className="directory-toolbar">
                <input
                    type="text"
                    placeholder="Search events..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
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
                <span>{totalEvents} events available</span>
            </div>

            {loading ? (
                <p>Loading events...</p>
            ) : error ? (
                <p className="directory-empty">{error}</p>
            ) : (
                <>
                    <div className="event-list">
                        {filteredEvents.length > 0 ? (
                            filteredEvents.map((event) => (
                                <div
                                    className="directory-event-card"
                                    key={event._id}
                                >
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
                                        date={formatDate(event.date)}
                                        location={event.location}
                                        price={event.price}
                                        onBook={() =>
                                            navigate('/seats', {
                                                state: { event }
                                            })
                                        }
                                    />
                                </div>
                            ))
                        ) : (
                            <p className="directory-empty">
                                No events found on this page.
                            </p>
                        )}
                    </div>

                    {totalPages > 1 && (
                        <div className="directory-pagination">
                            <PaginationControls
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={setCurrentPage}
                            />
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

export default Events;
