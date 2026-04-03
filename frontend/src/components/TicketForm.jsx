import React, { useState } from "react";

export default function TicketForm({ onSubmit, loading }) {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(message, () => setMessage(""));
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Submit Support Ticket</h2>
      <textarea
        placeholder="Describe the user's issue here..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows="7"
      />
      <button type="submit" disabled={loading}>
        {loading ? "Analyzing..." : "Analyze Ticket"}
      </button>
    </form>
  );
}
