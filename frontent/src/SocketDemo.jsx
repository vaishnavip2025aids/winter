
import React, { useEffect } from "react";
import socket from "./socket";

const SocketDemo = () => {

    // Send message to backend
    const sendMessage = () => {
        socket.emit("send_message", "Hello server from client");
    };

    useEffect(() => {

        // Successful connection
        socket.on("connect", () => {
            console.log("Connected to server");
            console.log("Socket ID:", socket.id);
        });

        // Receive welcome message
        socket.on("welcome", (msg) => {
            console.log("Welcome message:", msg);
        });

        // Connection error
        socket.on("connect_error", (error) => {
            console.error("Socket error:", error.message);
        });

        // Disconnection
        socket.on("disconnect", (reason) => {
            console.log("Disconnected:", reason);
        });

        // Connect to server
        socket.connect();

        // Cleanup
        return () => {
            socket.off("connect");
            socket.off("welcome");
            socket.off("connect_error");
            socket.off("disconnect");

            socket.disconnect();
        };

    }, []);

    return (
        <div>
            <h2>Socket.IO Connection Status</h2>

            <p>Check browser console for connection details.</p>

            <button onClick={sendMessage}>
                Send Message
            </button>
        </div>
    );
};

export default SocketDemo;
