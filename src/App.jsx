import "./App.css";
import Navbar from "./components/Navbar";
import EventCard from "./components/EventCard";
import PaginationControls from "./components/PaginationControls";

function App() {
  return (
    <div>
      <Navbar />

      <h1>Welcome to EventHub</h1>
      <p>Discover and book your favourite events.</p>
 
      <h2>Upcoming Events</h2>
      <div className="event-grid">

  <EventCard
    title="Tech Conference 2026"
    date="December 15, 2026"
    location="Chennai"
    price="₹499"
  />

  <EventCard
    title="Music Festival"
    date="December 20, 2026"
    location="Chennai"
    price="₹799"
  />

  <EventCard
    title="Food Carnival"
    date="December 25, 2026"
    location="Bangalore"
    price="₹399"
  />

  <EventCard
    title="College Fest"
    date="December 30, 2026"
    location="Coimbatore"
    price="₹299"
  />
  

</div>
      <PaginationControls />
    </div>
    
  );
}

export default App;
