import "./AIChat.css";
import { useState } from "react";
import {
  FaPaperPlane,
  FaRobot,
  FaUserAstronaut,
} from "react-icons/fa";

function AIChat() {
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Mission Control AI online. How can I assist you today?",
    },
  ]);

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = {
      sender: "user",
      text: input,
    };

    const aiMessage = {
      sender: "ai",
      text: "Telemetry received. AI analysis is currently simulated. Backend integration will be added later.",
    };

    setMessages([...messages, userMessage, aiMessage]);
    setInput("");
  };

  return (
    <div className="ai-chat">

      <div className="chat-header">
        <FaRobot />
        <h2>Mission AI Assistant</h2>
      </div>

      <div className="chat-body">

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.sender}`}
          >
            <div className="avatar">
              {msg.sender === "ai" ? (
                <FaRobot />
              ) : (
                <FaUserAstronaut />
              )}
            </div>

            <div className="bubble">
              {msg.text}
            </div>
          </div>
        ))}

      </div>

      <div className="chat-input">

        <input
          type="text"
          placeholder="Ask Mission AI..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
        />

        <button onClick={sendMessage}>
          <FaPaperPlane />
        </button>

      </div>

    </div>
  );
}

export default AIChat;