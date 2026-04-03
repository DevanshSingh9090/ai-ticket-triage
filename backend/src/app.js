require("dotenv").config();
const express = require("express");
const cors = require("cors");
const ticketRoutes = require("./routes/ticketRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ success: true, message: "API is healthy" });
});

app.use("/tickets", ticketRoutes);

app.use(errorHandler);

module.exports = app;
