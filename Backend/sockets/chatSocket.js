
const jwt = require("jsonwebtoken");
const Message = require("../models/Message");
const User = require("../models/User");

const initializeChatSocket = (io) => {

    // Authenticate users using their login cookie
    io.use((socket, next) => {
        try {
            const cookieHeader = socket.handshake.headers.cookie || "";

            const tokenCookie = cookieHeader
                .split(";")
                .map(cookie => cookie.trim())
                .find(cookie => cookie.startsWith("token="));

            if (!tokenCookie) {
                return next(new Error("Please login first"));
            }

            const token = decodeURIComponent(
                tokenCookie.substring("token=".length)
            );

            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET
            );

            socket.userId = decoded.id || decoded.userId;

            if (!socket.userId) {
                return next(new Error("User ID not found"));
            }

            next();

        } catch (error) {
            console.error("Socket authentication failed:", error.message);
            next(new Error("Authentication failed. Please login again."));
        }
    });

    io.on("connection", (socket) => {

        console.log("Chat connected:", socket.userId);

        // Each user joins their personal room
        socket.join(`user:${socket.userId}`);

        // Send a message
        socket.on("chat_message", async (data, callback) => {
            try {
                const { receiverId, content } = data || {};

                if (!receiverId || !content?.trim()) {
                    return callback?.({
                        success: false,
                        message: "Receiver ID and message are required"
                    });
                }

                if (receiverId === socket.userId.toString()) {
                    return callback?.({
                        success: false,
                        message: "You cannot send a message to yourself"
                    });
                }

                const receiver = await User.findById(receiverId);

                if (!receiver) {
                    return callback?.({
                        success: false,
                        message: "Receiver user not found"
                    });
                }

                // Save message in MongoDB
                const message = await Message.create({
                    sender: socket.userId,
                    receiver: receiverId,
                    content: content.trim()
                });

                const populatedMessage = await Message.findById(message._id)
                    .populate("sender", "name email")
                    .populate("receiver", "name email");

                // Deliver immediately to receiver
                io.to(`user:${receiverId}`).emit(
                    "receive_msg",
                    populatedMessage
                );

                // Confirm successful delivery to sender
                callback?.({
                    success: true,
                    message: populatedMessage
                });

                console.log("Message sent successfully");

            } catch (error) {
                console.error("Chat message error:", error);

                callback?.({
                    success: false,
                    message: "Unable to send message"
                });
            }
        });

        socket.on("disconnect", () => {
            console.log("Chat disconnected:", socket.userId);
        });
    });
};

module.exports = initializeChatSocket;
