
import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import EventCard from "./components/EventCard";
import PaginationControls from "./components/PaginationControls";

function App() {
  // State management
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [quantity, setQuantity] = useState(1);
  const [showForm, setShowForm] = useState(false);

  // Admin form state
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    price: "",
    category: ""
  });

  // Form validation and submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.description.trim() ||
      !formData.date ||
      !formData.location.trim() ||
      formData.price === "" ||
      !formData.category
    ) {
      alert("Please fill in all event details.");
      return;
    }

    if (
      !Number.isFinite(Number(formData.price)) ||
      Number(formData.price) < 0
    ) {
      alert("Please enter a valid ticket price.");
      return;
    }

    alert("Event details submitted successfully!");

    setFormData({
      title: "",
      description: "",
      date: "",
      location: "",
      price: "",
      category: ""
    });

    setShowForm(false);
  };

  // Event data
  const events = [
    {
      title: "Tech Conference 2026",
      date: "December 15, 2026",
      location: "Chennai",
      price: "₹499",
      category: "Technology"
    },
    {
      title: "Music Festival",
      date: "December 20, 2026",
      location: "Chennai",
      price: "₹799",
      category: "Music"
    },
    {
      title: "Food Carnival",
      date: "December 25, 2026",
      location: "Bangalore",
      price: "₹399",
      category: "Food"
    },
    {
      title: "College Fest",
      date: "December 30, 2026",
      location: "Coimbatore",
      price: "₹299",
      category: "Education"
    }
  ];

  // Search and category filtering
  const filteredEvents = events.filter((event) => {
    const matchesSearch = event.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || event.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <Navbar />

      <h1>Welcome to EventHub</h1>
      <p>Discover and book your favourite events.</p>

      {/* Admin Add Event button */}
      <button onClick={() => setShowForm(!showForm)}>
        {showForm ? "Close Form" : "Add Event"}
      </button>

      {/* Expandable Admin Event Form */}
      {showForm && (
        <form onSubmit={handleSubmit}>
          <h2>Admin - Add New Event</h2>
          <p>Enter the event details below.</p>

          {/* Event Title */}
          <label>Event Title</label>
          <input
            type="text"
            placeholder="Enter event title"
            value={formData.title}
            onChange={(e) =>
              setFormData({
                ...formData,
                title: e.target.value
              })
            }
          />

          {/* Event Description */}
          <label>Event Description</label>
          <textarea
            placeholder="Enter event description"
            value={formData.description}
            onChange={(e) =>
              setFormData({
                ...formData,
                description: e.target.value
              })
            }
          />

          {/* Event Date */}
          <label>Event Date</label>
          <input
            type="date"
            value={formData.date}
            onChange={(e) =>
              setFormData({
                ...formData,
                date: e.target.value
              })
            }
          />

          {/* Event Location */}
          <label>Event Location</label>
          <input
            type="text"
            placeholder="Enter event location"
            value={formData.location}
            onChange={(e) =>
              setFormData({
                ...formData,
                location: e.target.value
              })
            }
          />

          {/* Ticket Price */}
          <label>Ticket Price (₹)</label>
          <input
            type="number"
            placeholder="Enter ticket price"
            min="0"
            step="0.01"
            value={formData.price}
            onChange={(e) =>
              setFormData({
                ...formData,
                price: e.target.value
              })
            }
          />

          {/* Event Category */}
          <label>Event Category</label>
          <select
            value={formData.category}
            onChange={(e) =>
              setFormData({
                ...formData,
                category: e.target.value
              })
            }
          >
            <option value="">Select Category</option>
            <option value="Technology">Technology</option>
            <option value="Music">Music</option>
            <option value="Food">Food</option>
            <option value="Education">Education</option>
          </select>

          {/* Submit Button */}
          <button type="submit">Submit Event</button>
        </form>
      )}

      <h2>Upcoming Events</h2>

      {/* Search input */}
      <input
        type="text"
        placeholder="Search events..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Category filter */}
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

      {/* Event cards */}
      <div className="event-grid">
        {filteredEvents.map((event, index) => (
          <EventCard
            key={index}
            title={event.title}
            date={event.date}
            location={event.location}
            price={event.price}
          />
        ))}

        {/* Ticket Quantity Controls */}
        <div>
          <h3>Ticket Quantity</h3>

          <button
            onClick={() =>
              setQuantity(Math.max(1, quantity - 1))
            }
          >
            -
          </button>

          <span>{quantity}</span>

          <button
            onClick={() => setQuantity(quantity + 1)}
          >
            +
          </button>
        </div>
      </div>

      <PaginationControls />
    </div>
  );
}

export default App;
