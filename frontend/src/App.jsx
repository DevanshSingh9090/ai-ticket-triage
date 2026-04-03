import React, { useEffect, useState } from "react";
import { analyzeTicket, getTickets } from "./api/client";
import TicketForm from "./components/TicketForm";
import ResultCard from "./components/ResultCard";
import TicketTable from "./components/TicketTable";
import StatusMessage from "./components/StatusMessage";

export default function App() {
  const [loading, setLoading] = useState(false);
  const [tickets, setTickets] = useState([]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const loadTickets = async () => {
    try {
      const response = await getTickets();
      setTickets(response.data || []);
    } catch (err) {
      setError("Failed to load ticket history");
    }
  };

  useEffect(() => {
    loadTickets();
  }, []);

  const handleSubmit = async (message, reset) => {
    try {
      setLoading(true);
      setError("");
      const response = await analyzeTicket(message);

      if (!response.success) {
        setError(response.error || "Something went wrong");
        return;
      }

      setResult(response.data);
      reset();
      loadTickets();
    } catch (err) {
      setError("Unable to analyze ticket");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <header>
        <h1>AI-Powered Support Ticket Triage</h1>
        <p>Local heuristic analyzer built with MERN stack</p>
      </header>

      <StatusMessage error={error} />
      <TicketForm onSubmit={handleSubmit} loading={loading} />
      <ResultCard result={result} />
      <TicketTable tickets={tickets} />
    </div>
  );
}
