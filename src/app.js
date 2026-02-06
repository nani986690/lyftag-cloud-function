const express = require("express");
const cors = require("cors");
const paymentRoutes = require("./routes/payment.routes");

const app = express();

// Middleware
app.use(cors({ origin: true })); // Accept requests from any origin
app.use(express.json());

// Routes
app.use("/", paymentRoutes);

module.exports = app;
