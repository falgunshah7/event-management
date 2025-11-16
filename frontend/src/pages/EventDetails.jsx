import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [tickets, setTickets] = useState([]);

  const userId = JSON.parse(localStorage.getItem("user"));
  const attendeeId = userId.id;

  useEffect(() => {
    async function fetchEvent() {
      try {
        const response = await fetch(`http://localhost:5000/api/events/${id}`);
        const data = await response.json();
        const event = data.data;
        setEvent(event);
        setTickets(
          event.ticketTypes.map((t) => ({
            ticketTypeId: t._id,
            name: t.name,
            price: t.type === "free" ? 0 : t.price,
            quantity: 0,
          }))
        );
      } catch (error) {
        console.error("Error fetching event details:", error);
      }
    }

    fetchEvent();
  }, [id]);

  const updateQuantity = (idx, value) => {
    const updated = [...tickets];
    updated[idx].quantity = value;
    setTickets(updated);
  };

  const placeOrder = async () => {
    const selectedTickets = tickets.filter((t) => t.quantity > 0);

    await fetch("http://localhost:5000/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        event: id,
        attendee: attendeeId,
        tickets: selectedTickets,
      }),
    });

    alert("Order placed successfully!");
  };

  if (!event) return <p>Loading...</p>;

  return (
    <div>
      <h2>{event.title}</h2>
      <p>{event.description}</p>

      <h3>Tickets</h3>

      {event.ticketTypes.map((ticket, idx) => (
        <div key={idx} style={{ marginBottom: 10 }}>
          <strong>{ticket.name}</strong> —{" "}
          {ticket.type === "free" ? "Free" : `₹${ticket.price}`}
          <br />
          Quantity:
          <input
            type="number"
            value={tickets[idx]?.quantity}
            min="0"
            className="w-full p-2 mb-3 border rounded"
            onChange={(e) => updateQuantity(idx, Number(e.target.value))}
          />
        </div>
      ))}

      <button onClick={placeOrder}>Place Order</button>
    </div>
  );
}
