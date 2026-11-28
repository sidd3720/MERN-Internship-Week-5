require("dotenv").config();

const express = require("express");
const app = express();

const userRoutes = require("./routes/userRoutes");
const logger = require("./utils/logger");
const errorHandler = require("./middleware/errorHandler");

// Middleware
app.use(express.json());
app.use(logger);

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to Day-5 Express API");
});

// User Routes
app.use("/api/users", userRoutes);

// Error Handler - always last
app.use(errorHandler);

// Port
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});