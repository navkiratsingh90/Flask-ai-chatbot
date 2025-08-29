import React, { useRef, useState } from "react";
import styles from "./Messages.module.css";
import { FaPaperclip } from "react-icons/fa";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import ChatMessage from "./ChatMessage";

const Messages = () => {
  const chat_id = useParams()
  // console.log(chat_id);
  const [allMessages,setAllMessages] = useState([
    {
      user_msg: "wow this is nice",
      bot_response : "yeah this is nice"
    }
  ])
  const [isLoading,setIsLoading] = useState(false)
  const user_id = useSelector((state) => state.Auth.user_id)
  const [message, setMessage] = useState("");

  const [input, setInput] = useState("");
  const fileInputRef = useRef(null);

  // Trigger file input click when clip icon is clicked
  const handleIconClick = () => {
    fileInputRef.current.click();
  };
  const beautifyCode = (code) => {
    try {
      return prettier.format(code, {
        parser: "babel",
        plugins: [parserBabel],
      });
    } catch (err) {
      console.error("Beautify error:", err);
      return code;
    }
  };
  const sendMessage = async (e) => {
    // e.preventDefault();
    setAllMessages(prev => [
      ...prev,{
        user_msg: message,
        bot_response : "Loading..."
      }
    ])
    try {
      setIsLoading(true)
      const res = await axios.post(`http://localhost:5000/api/chat/send`, {
              user_id : user_id,
              message : message,
              chat_id : chat_id.id
            }, {
              headers: { "Content-Type": "application/json" },
            }
      );
      
      console.log(res.data); // success message
      // handleMessage(res.data.respons)
      let responseText = res.data.response
      let finalText = res.data.response;

  // if bot sends code in triple backticks
  const codeMatch = responseText.match(/```([\s\S]*?)```/);
  if (codeMatch) {
    const rawCode = codeMatch[1];
    const prettyCode = beautifyCode(rawCode);

    // replace raw code with beautified code
    finalText = responseText.replace(rawCode, prettyCode);
  }
      setAllMessages(prev => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          ...updated[updated.length - 1],
          bot_response: res.data.response   // replace "Loading..."
        };
        return updated;
      });
      toast.success(res.data.msg)
    } catch (error) {
      console.error(error);
      // alert(error.response?.data?.error || "Signup failed");
    }
    finally{
      setIsLoading(false)
    }
  };
  // Handle file selection
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      console.log("Selected file:", file.name);
      // You can upload the file or show a preview here
    }
  };
  // const sendMessage = async (input)

  return (
    <div className={styles.chatContainer}>
      {/* Messages Area */}
      <div className={styles.messages}>

        { allMessages.length > 0 ?
        allMessages.map((msg) => (
          <div
            key={msg.id}
            className={`${styles.container}`}
          >
            <div className={`${styles.message} ${styles.myMessage}`}>
              {msg.user_msg}
            </div>
            <div className={`${styles.message} ${styles.botMessage}` }>
            <ChatMessage text={msg.bot_response} />

            </div>
          </div>
        )): 'no chats yet'
      }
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
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={() => sendMessage()} className={styles.sendBtn} >
          Send
        </button>
      </div>
    </div>
  );
};

export default Messages;
