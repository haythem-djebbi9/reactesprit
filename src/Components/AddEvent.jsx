import React, { useState } from "react";
import { addEvent } from "../service/api";
import { useNavigate } from "react-router-dom";

function AddEvent() {
  const navigate = useNavigate();

  const [event, setEvent] = useState({
    title: "",
    date: "",
    location: ""
  });

  const [errors, setErrors] = useState({});

  // Validation
  const validate = () => {
    let newErrors = {};

    if (!event.title.trim()) {
      newErrors.title = "Title is required";
    } else if (event.title.length < 3) {
      newErrors.title = "Title must be at least 3 characters";
    }

    if (!event.date) {
      newErrors.date = "Date is required";
    } else {
      const selectedDate = new Date(event.date);
      const today = new Date();
      today.setHours(0,0,0,0);

      if (selectedDate < today) {
        newErrors.date = "Date cannot be in the past";
      }
    }

    if (!event.location.trim()) {
      newErrors.location = "Location is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setEvent({ ...event, [e.target.name]: e.target.value });

    // supprimer l'erreur quand l'utilisateur tape
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    await addEvent(event);
    navigate("/");
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h2>Add Event</h2>

      <form onSubmit={handleSubmit} noValidate>

        {/* Title */}
        <div>
          <input
            name="title"
            placeholder="Title"
            value={event.title}
            onChange={handleChange}
          />
          {errors.title && (
            <p style={{ color: "red" }}>{errors.title}</p>
          )}
        </div>

        {/* Date */}
        <div>
          <input
            name="date"
            type="date"
            value={event.date}
            onChange={handleChange}
          />
          {errors.date && (
            <p style={{ color: "red" }}>{errors.date}</p>
          )}
        </div>

        {/* Location */}
        <div>
          <input
            name="location"
            placeholder="Location"
            value={event.location}
            onChange={handleChange}
          />
          {errors.location && (
            <p style={{ color: "red" }}>{errors.location}</p>
          )}
        </div>

        <button type="submit" style={{ marginTop: "10px" }}>
          Add Event
        </button>
      </form>
    </div>
  );
}

export default AddEvent;