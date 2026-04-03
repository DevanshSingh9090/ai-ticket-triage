const API_BASE = "http://localhost:5000";

export async function analyzeTicket(message) {
  const response = await fetch(`${API_BASE}/tickets/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message })
  });
  return response.json();
}

export async function getTickets() {
  const response = await fetch(`${API_BASE}/tickets`);
  return response.json();
}
