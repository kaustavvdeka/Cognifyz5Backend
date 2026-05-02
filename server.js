require("dotenv").config();
const express = require("express");
const passport = require("passport");
const cors = require("cors");
const morgan = require("morgan");

const rateLimiter = require("./middleware/rateLimiter");
const errorHandler = require("./middleware/errorHandler");
const logger = require("./utils/logger");

require("./config/passport");       // OAuth strategy
require("./config/redisClient");    // Redis init

const githubRoutes = require("./routes/githubRoutes");

const app = express();

// ✅ CORS (important for frontend-backend communication)
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

// Core middleware
app.use(express.json());

// Logging (Morgan → Winston)
app.use(
  morgan("combined", {
    stream: {
      write: (message) => logger.info(message.trim()),
    },
  })
);

// Passport init
app.use(passport.initialize());

// Rate limiter
app.use(rateLimiter);

// Routes
app.use("/api", githubRoutes);

// Health route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Error handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});