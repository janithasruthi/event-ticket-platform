
function EventCard({ title, date, location, price }) {
  return (
    <div>
      <h2>{title}</h2>
      <p>{date}</p>
      <p>{location}</p>
      <p>{price}</p>
    </div>
  );
}

export default EventCard;
