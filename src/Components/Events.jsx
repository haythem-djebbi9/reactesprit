import React, { useState, useEffect } from "react";
import { Row, Alert } from "react-bootstrap";
import Event from "./Event";
import data from "../events.json";

function Events() {

  const [events, setEvents] = useState(data);
  const [message, setMessage] = useState("");
  const [showWelcome, setShowWelcome] = useState(false);

  // 🟢 Cycle de vie (componentDidMount)
  useEffect(() => {
    console.log("Component Mounted");

    setShowWelcome(true);

    setTimeout(() => {
      setShowWelcome(false);
    }, 3000);
  }, []);

  // 🔵 Fonction buy
  const buy = (index) => {
    const updatedEvents = [...events];

    if (updatedEvents[index].nbTickets > 0) {
      updatedEvents[index].nbTickets--;
      updatedEvents[index].nbParticipants++;
      setEvents(updatedEvents);

      setMessage("You have booked an event");

      setTimeout(() => {
        setMessage("");
      }, 2000);
    }
  };

  // 🔴 Fonction Like / Dislike
  const toggleLike = (index) => {
    const updatedEvents = [...events];
    updatedEvents[index].like =
      !updatedEvents[index].like;

    setEvents(updatedEvents);
  };

  return (
    <div className="container mt-4">

      {showWelcome && (
        <Alert variant="success">
          Welcome to ESPRIT Events Platform 🎉
        </Alert>
      )}

      {message && (
        <Alert variant="info">
          {message}
        </Alert>
      )}

      <Row>
        {events.map((event, index) => (
          <Event
            key={index}
            event={event}
            buy={() => buy(index)}
            toggleLike={() => toggleLike(index)}
          />
        ))}
      </Row>
    </div>
  );
}

export default Events;
