const mongoose = require("mongoose");

const TicketSchema = new mongoose.Schema(
  {
    message: { type: String, required: true, trim: true },
    category: { type: String, required: true },
    priority: { type: String, required: true },
    urgency: { type: Boolean, default: false },
    signals: [{ type: String }],
    keywords: [{ type: String }],
    confidence: { type: Number, required: true },
    customRuleApplied: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Ticket", TicketSchema);
