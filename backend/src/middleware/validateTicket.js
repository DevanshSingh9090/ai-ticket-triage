function validateTicket(req, res, next) {
  const { message } = req.body;

  if (!message || typeof message !== "string" || !message.trim()) {
    return res.status(400).json({
      success: false,
      error: "Ticket message is required"
    });
  }

  if (message.trim().length < 8) {
    return res.status(400).json({
      success: false,
      error: "Ticket message must be at least 8 characters long"
    });
  }

  next();
}

module.exports = validateTicket;
