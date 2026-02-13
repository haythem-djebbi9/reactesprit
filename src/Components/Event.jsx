import { Card, Button, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

function Event({ event, buy, toggleLike }) {
  return (
    <Col md={4} className="mb-4">
      <Card>

        <Card.Body>

          <Card.Title>
          <Link
  to={`/event/${encodeURIComponent(event.name)}`} // singular, encodeURIComponent
  style={{ textDecoration: "none" }}
>
  {event.name}
</Link>

              {event.name}
          </Card.Title>

          <Card.Text>{event.description}</Card.Text>
          <Card.Text>Price: {event.price} TND</Card.Text>
          <Card.Text>Tickets: {event.nbTickets}</Card.Text>
          <Card.Text>
            Participants: {event.nbParticipants}
          </Card.Text>

          {event.nbTickets === 0 && (
            <Card.Text className="text-danger">
              Sold Out
            </Card.Text>
          )}

          <Button
            variant="primary"
            onClick={buy}
            disabled={event.nbTickets === 0}
            className="me-2"
          >
            Book an event
          </Button>

          <Button
            variant={event.like ? "danger" : "outline-danger"}
            onClick={toggleLike}
          >
            {event.like ? "Dislike" : "Like"}
          </Button>

        </Card.Body>
      </Card>
    </Col>
  );
}

export default Event;
