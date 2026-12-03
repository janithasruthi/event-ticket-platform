function EventCard(props) {
  return (
    <div>
      <h2>{props.title}</h2>
      <p>{props.date}</p>
      <p>{props.location}</p>
      <p>{props.price}</p>
    </div>
  );
}

export default EventCard;