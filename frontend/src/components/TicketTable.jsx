import React from "react";

export default function TicketTable({ tickets }) {
  return (
    <div className="card">
      <h2>Recent Tickets</h2>
      <div className="tableWrap">
        <table>
          <thead>
            <tr>
              <th>Message</th>
              <th>Category</th>
              <th>Priority</th>
              <th>Urgency</th>
              <th>Confidence</th>
              <th>Created</th>
            </tr>
          </thead>
          <tbody>
            {tickets.length ? tickets.map((ticket) => (
              <tr key={ticket._id}>
                <td>{ticket.message}</td>
                <td>{ticket.category}</td>
                <td>{ticket.priority}</td>
                <td>{ticket.urgency ? "Yes" : "No"}</td>
                <td>{ticket.confidence}</td>
                <td>{new Date(ticket.createdAt).toLocaleString()}</td>
              </tr>
            )) : (
              <tr>
                <td colSpan="6" style={{ textAlign: "center" }}>No tickets analyzed yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
