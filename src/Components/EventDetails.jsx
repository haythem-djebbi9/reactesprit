import { useParams } from "react-router-dom";
import data from "../events.json";

function EventDetails() {
  const { name } = useParams();

  const event = data.find(
    (e) => e.name === name
  );

  if (!event) {
    return <h2>Event not found</h2>;
  }

  return (
    <div>
      <h2>{event.name}</h2>
      <p>{event.description}</p>
      <p>Price: {event.price} TND</p>
      <p>Tickets: {event.nbTickets}</p>
      <p>Participants: {event.nbParticipants}</p>
    </div>
  );
}

export default EventDetails;
