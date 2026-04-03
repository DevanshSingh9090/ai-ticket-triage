const { createAnalyzedTicket, getRecentTickets } = require("../services/ticketService");

async function analyzeTicketController(req, res, next) {
  try {
    const { message } = req.body;
    const ticket = await createAnalyzedTicket(message);
    return res.status(201).json({ success: true, data: ticket });
  } catch (error) {
    next(error);
  }
}

async function getTicketsController(req, res, next) {
  try {
    const tickets = await getRecentTickets();
    return res.json({ success: true, count: tickets.length, data: tickets });
  } catch (error) {
    next(error);
  }
}

module.exports = { analyzeTicketController, getTicketsController };
