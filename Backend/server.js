
const express = require("express");
const connectDB = require("./config/db");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

require("dotenv").config();

const app = express();


const corsOptions = {
    origin: [
        "https://winter-frontent.vercel.app",
        "http://localhost:5173"
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(cors(corsOptions));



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

app.get("/api", (req, res) => {
    res.json({
        message: "API is working successfully!"
    });
});

// Error handler
const errorHandler = require("./middleware/errorMiddleware");
app.use(errorHandler);

// Create HTTP server
const server = http.createServer(app);

// Socket.IO
const io = new Server(server, {
    cors: {
        origin: ["https://winter-frontent.vercel.app"],
        credentials: true,
        methods: ["GET", "POST"]
    }
});

// Initialize chat only once
const initializeChatSocket = require("./sockets/chatSocket");
initializeChatSocket(io);

// Start server
const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await connectDB();

        server.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
            console.log("Socket.IO chat is ready");
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();


