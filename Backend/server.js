
const express = require("express");
const connectDB = require("./config/db");
const helmet = require("helmet");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Routes
const taskRoutes = require("./routes/taskRoutes");

// Middleware
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

app.use(helmet());
app.use(express.json());

// Database connection
connectDB();

// API Routes
app.use("/api/tasks", taskRoutes);

// Test API
app.get("/api", (req, res) => {
    res.send("API is working successfully!");
});

// Error Handler
const errorHandler = require("./middleware/errorMiddleware");
app.use(errorHandler);
app.use("/api", require("./routes/uploadRoutes"));

// Start Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
