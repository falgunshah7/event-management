import { useEffect, useState } from "react";

export default function EventsList() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    async function fetchEvents() {
      try {
        const response = await fetch("http://localhost:5000/api/events");
        const data = await response.json();
        setEvents(data.data);
      } catch (error) {
        console.error("Error fetching events:", error);
      }
    }

    fetchEvents();
  }, []);

  console.log(events);

  return (
    <div>
      <h2>Available Events</h2>

      {events.map((event) => (
        <div key={event._id}>
          <h3>{event.title}</h3>
          <p>
            {event.location} • {new Date(event.date).toDateString()}
          </p>
          <a href={`/event/${event._id}`}>View Details</a>
          <hr />
        </div>
      ))}
    </div>
  );
}
