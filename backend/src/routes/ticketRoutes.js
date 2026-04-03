const router = require("express").Router();
const { analyzeTicketController, getTicketsController } = require("../controllers/ticketController");
const validateTicket = require("../middleware/validateTicket");

router.post("/analyze", validateTicket, analyzeTicketController);
router.get("/", getTicketsController);

module.exports = router;
