
const express = require("express");
const connectDB = require("./config/db");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"]
}));

app.use(helmet());
app.use(express.json());
app.use(cookieParser());

// Routes
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const aiRoutes = require("./routes/aiRoutes");
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api", uploadRoutes);

app.use("/api/ai", aiRoutes);


// Test route
app.get("/api", (req, res) => {
    res.json({ message: "API is working successfully!" });
});

// Error handler
const errorHandler = require("./middleware/errorMiddleware");
app.use(errorHandler);

// Connect database and start server
const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
