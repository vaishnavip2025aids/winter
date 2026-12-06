
import { useEffect, useState } from "react";
import socket from "../socket";

function Chat() {

    const [receiverId, setReceiverId] = useState("");
    const [content, setContent] = useState("");
    const [messages, setMessages] = useState([]);
    const [connected, setConnected] = useState(false);

    useEffect(() => {

        const handleConnect = () => {
            console.log("Chat connected");
            setConnected(true);
        };

        const handleDisconnect = () => {
            console.log("Chat disconnected");
            setConnected(false);
        };

        const handleError = (error) => {
            console.error("Socket error:", error.message);
            setConnected(false);
        };

        const handleReceiveMessage = (message) => {
            setMessages((prev) => [...prev, message]);
        };

        socket.on("connect", handleConnect);
        socket.on("disconnect", handleDisconnect);
        socket.on("connect_error", handleError);
        socket.on("receive_msg", handleReceiveMessage);

        if (!socket.connected) {
            socket.connect();
        }

        return () => {
            socket.off("connect", handleConnect);
            socket.off("disconnect", handleDisconnect);
            socket.off("connect_error", handleError);
            socket.off("receive_msg", handleReceiveMessage);
        };

    }, []);

    const sendMessage = () => {

        if (!receiverId.trim() || !content.trim()) {
            alert("Enter receiver ID and message");
            return;
        }

        if (!socket.connected) {
            alert("Socket is not connected");
            return;
        }

        socket.emit(
            "chat_message",
            {
                receiverId: receiverId.trim(),
                content: content.trim()
            },
            (response) => {

                if (response?.success) {

                    setMessages((prev) => [
                        ...prev,
                        response.message
                    ]);

                    setContent("");

                } else {
                    alert(response?.message || "Message failed");
                }
            }
        );
    };

    return (
        <div className="max-w-xl mx-auto p-6">

            <h1 className="text-2xl font-bold mb-4">
                PulseWorks One-to-One Chat
            </h1>

            <p className="mb-4">
                Status: {connected ? "Connected" : "Disconnected"}
            </p>

            <input
                type="text"
                placeholder="Enter receiver user ID"
                value={receiverId}
                onChange={(e) => setReceiverId(e.target.value)}
                className="border p-2 w-full mb-4 rounded"
            />

            <div className="border rounded-lg p-4 h-80 overflow-y-auto mb-4">

                {messages.map((message, index) => (

                    <div
                        key={message._id || index}
                        className="bg-gray-100 text-black p-3 rounded mb-2"
                    >
                        <p>{message.content}</p>
                    </div>

                ))}

            </div>

            <div className="flex gap-2">

                <input
                    type="text"
                    placeholder="Type your message..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") sendMessage();
                    }}
                    className="border p-2 flex-1 rounded"
                />

                <button
                    onClick={sendMessage}
                    disabled={!connected}
                    className="bg-blue-600 text-white px-5 rounded disabled:opacity-50"
                >
                    Send
                </button>

            </div>

        </div>
    );
}

export default Chat;
