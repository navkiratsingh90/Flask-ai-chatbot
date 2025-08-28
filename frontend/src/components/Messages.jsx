import React, { useRef, useState } from "react";
import styles from "./Messages.module.css";
import { FaPaperclip } from "react-icons/fa";

const Messages = () => {
  const [messages, setMessages] = useState([
    // { id: 1, text: "Hello! How can I help you today?", sender: "bot" },
    // { id: 2, text: "Tell me a joke.", sender: "me" },
    // { id: 3, text: "Why don’t skeletons fight each other? They don’t have the guts!", sender: "bot" },
  ]);

  const [input, setInput] = useState("");
  const fileInputRef = useRef(null);

  // Trigger file input click when clip icon is clicked
  const handleIconClick = () => {
    fileInputRef.current.click();
  };

  // Handle file selection
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      console.log("Selected file:", file.name);
      // You can upload the file or show a preview here
    }
  };
  const handleSend = () => {
    if (!input.trim()) return;

    const newMessage = { id: Date.now(), text: input, sender: "me" };
    setMessages([...messages, newMessage]);
    setInput("");

    // Simulated bot reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, text: "Got it! 👍", sender: "bot" },
      ]);
    }, 1000);
  };
  // const sendMessage = async (input)

  return (
    <div className={styles.chatContainer}>
      {/* Messages Area */}
      <div className={styles.messages}>
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`${styles.message} ${
              msg.sender === "me" ? styles.myMessage : styles.botMessage
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* Input Bar */}
      <div className={styles.inputBar}>
        <div className={styles.clip}>
        <input
        type="file"
        ref={fileInputRef}
        style={{ display: "none" }}
        onChange={handleFileChange}
      />
          <span onClick={handleIconClick} style={{ fontSize: "20px", cursor: "pointer" }}>
        <FaPaperclip/>
      </span>
        </div>
        <input
          type="text"
          className={styles.input}
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={() => sendMessage(input)} className={styles.sendBtn} >
          Send
        </button>
      </div>
    </div>
  );
};

export default Messages;
