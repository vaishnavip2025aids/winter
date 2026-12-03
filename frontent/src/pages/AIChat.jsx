
import React, { useState } from "react";
import API from "../services/api";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const AIChat = () => {

    const [prompt, setPrompt] = useState("");
    const [answer, setAnswer] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!prompt.trim()) {
            return;
        }

        try {
            setLoading(true);
            setAnswer("");

            const response = await API.post("/ai/ask", {
                prompt: prompt
            });

            setAnswer(response.data.answer);

        } catch (error) {
            console.error("AI Error:", error);

            setAnswer(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            maxWidth: "800px",
            margin: "40px auto",
            padding: "25px",
            background: "#ffffff",
            borderRadius: "12px",
            boxShadow: "0 2px 12px rgba(0,0,0,0.1)"
        }}>

            <h1>AI Assistant</h1>

            <p>Ask anything and get an AI-generated response.</p>

            <form onSubmit={handleSubmit}>

                <textarea
                    rows={5}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Enter your question here..."
                    style={{
                        width: "100%",
                        padding: "12px",
                        borderRadius: "8px",
                        border: "1px solid #ccc",
                        fontSize: "16px",
                        resize: "vertical",
                        boxSizing: "border-box"
                    }}
                />

                <button
                    type="submit"
                    disabled={loading}
                    style={{
                        marginTop: "15px",
                        padding: "12px 25px",
                        background: "#2563eb",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer"
                    }}
                >
                    {loading ? "Generating..." : "Ask AI"}
                </button>

            </form>

            {answer && (
                <div style={{
                    marginTop: "25px",
                    padding: "20px",
                    background: "#f8fafc",
                    borderRadius: "8px"
                }}>

                    <h2>AI Response</h2>

                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {answer}
                    </ReactMarkdown>

                </div>
            )}

        </div>
    );
};

export default AIChat;
