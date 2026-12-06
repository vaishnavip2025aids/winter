
import React, { useEffect, useState } from "react";
import socket from "./socket";

const SendMessage = () => {

    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);

    useEffect(() => {

        socket.connect();

        // Receive messages from server
        const handleMessage = (data) => {
            setMessages((prev) => [...prev, data]);
        };

        socket.on("receive_message", handleMessage);

        return () => {
            socket.off("receive_message", handleMessage);
            socket.disconnect();
        };

    }, []);

    // Send message
    const sendMessage = () => {

        if (!message.trim()) return;

        socket.emit("send_message", message);

        setMessage("");
    };

    return (
        <div className="p-5">

            <h1 className="text-2xl font-bold mb-4">
                Socket Message Demo
            </h1>

            <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Enter message"
                className="border p-2 rounded mr-2"
            />

            <button
                onClick={sendMessage}
                className="bg-blue-500 text-white px-4 py-2 rounded"
            >
                Send Message
            </button>

            <div className="mt-5">

                <h2 className="font-bold mb-2">
                    Received Messages
                </h2>

                {messages.map((msg, index) => (
                    <p key={index} className="border p-2 mb-2 rounded">
                        {msg}
                    </p>
                ))}

            </div>

        </div>
    );
};

export default SendMessage;
