import { useState } from "react";

export default function CreateEventForm() {
  const userId = JSON.parse(localStorage.getItem("user"));
  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    date: "",
    status: "draft",
    ticketTypes: [
      {
        name: "",
        type: "free",
        price: 0,
        quantity: 1,
        rangeStart: "",
        rangeEnd: "",
      },
    ],
  });

  // Update form fields
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Ticket change handler
  const handleTicketChange = (index, e) => {
    const updatedTickets = [...form.ticketTypes];
    updatedTickets[index][e.target.name] = e.target.value;
    setForm({ ...form, ticketTypes: updatedTickets });
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      organizer: userId.id,
      ...form,
      ticketTypes: form.ticketTypes.map((t) => ({
        name: t.name,
        type: t.type,
        price: Number(t.price),
        quantity: Number(t.quantity),
        range: {
          start: t.rangeStart ? Number(t.rangeStart) : undefined,
          end: t.rangeEnd ? Number(t.rangeEnd) : undefined,
        },
      })),
    };

    console.log("Event Created:", payload);

    // API request to backend
    const res = await fetch("http://localhost:5000/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (res.ok) {
      alert(data.message);
    } else {
      alert(data.message);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "20px auto" }}>
      <h2>Create Event</h2>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-black p-6 rounded-lg shadow-md"
      >
        <input
          type="text"
          name="title"
          placeholder="Event Title"
          className="w-full p-2 mb-3 border rounded"
          value={form.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Event Description"
          className="w-full p-2 mb-3 border rounded"
          value={form.description}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          className="w-full p-2 mb-3 border rounded"
          value={form.location}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="date"
          className="w-full p-2 mb-3 border rounded"
          value={form.date}
          onChange={handleChange}
          required
        />

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="w-full p-2 mb-3 border rounded"
        >
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>

        <hr />

        <h3>Ticket Types</h3>

        {form.ticketTypes.map((ticket, index) => (
          <div
            key={index}
            style={{
              padding: "10px",
              border: "1px solid #ccc",
              marginBottom: 8,
            }}
          >
            <input
              type="text"
              name="name"
              placeholder="Ticket Name"
              className="w-full p-2 mb-3 border rounded"
              value={ticket.name}
              onChange={(e) => handleTicketChange(index, e)}
              required
            />

            <select
              name="type"
              className="w-full p-2 mb-3 border rounded"
              value={ticket.type}
              onChange={(e) => handleTicketChange(index, e)}
            >
              <option value="free">Free</option>
              <option value="paid">Paid</option>
            </select>

            {ticket.type === "paid" && (
              <input
                type="number"
                name="price"
                placeholder="Price"
                className="w-full p-2 mb-3 border rounded"
                value={ticket.price}
                onChange={(e) => handleTicketChange(index, e)}
                required
              />
            )}

            <input
              type="number"
              name="quantity"
              placeholder="Quantity"
              className="w-full p-2 mb-3 border rounded"
              value={ticket.quantity}
              onChange={(e) => handleTicketChange(index, e)}
              required
            />

            {/* Ticket number range */}
            <input
              type="number"
              name="rangeStart"
              placeholder="Range Start"
              className="w-full p-2 mb-3 border rounded"
              value={ticket.rangeStart}
              onChange={(e) => handleTicketChange(index, e)}
            />

            <input
              type="number"
              name="rangeEnd"
              placeholder="Range End"
              className="w-full p-2 mb-3 border rounded"
              value={ticket.rangeEnd}
              onChange={(e) => handleTicketChange(index, e)}
            />
          </div>
        ))}

        <br />
        <br />

        <button type="submit">Create Event</button>
      </form>
    </div>
  );
}
