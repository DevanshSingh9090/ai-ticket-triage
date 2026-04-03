const Ticket = require("../models/Ticket");
const { analyzeTicket } = require("./analyzer");

async function createAnalyzedTicket(message) {
  const analysis = analyzeTicket(message);
  const ticket = await Ticket.create({ message, ...analysis });
  return ticket;
}

async function getRecentTickets() {
  return Ticket.find().sort({ createdAt: -1 });
}

module.exports = { createAnalyzedTicket, getRecentTickets };
