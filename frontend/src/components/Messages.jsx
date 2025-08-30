import React, { useEffect, useRef, useState } from "react";
import styles from "./Messages.module.css";
import { FaArrowRight } from "react-icons/fa";
import { useSelector } from "react-redux";
import {  useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import ChatMessage from "./ChatMessage";
import Loader from "./Loader";

const Messages = () => {
  const chat_id = useParams()
  // console.log(chat_id);
  const [allMessages,setAllMessages] = useState([])
  const [isLoading,setIsLoading] = useState(false)
  const [isFetching,setIsFetching] = useState(false)
  const user_id = useSelector((state) => state.Auth.user_id)
  const [message, setMessage] = useState("");


  const sendMessage = async (e) => {
    // e.preventDefault();
    setAllMessages(prev => [
      ...prev,{
        user_msg: message,
        bot_response : ""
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
      setAllMessages(prev => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          ...updated[updated.length - 1],
          bot_response: res.data.response   
        };
        return updated;
      });
      toast.success(res.data.msg)
    } catch (error) {
      console.error(error);
      toast.warn(error.response.data.msg)
    }
    finally{
      setIsLoading(false)
    }
    setMessage("")
  };
  const fetchMessages = async () => {
    try {
      setIsFetching(true)
      const res = await axios.get(
        `http://localhost:5000/api/chat/getConvo/${chat_id.id}`,
      );

      console.log(res.data); 
        setAllMessages(res.data.response)
      // toast.success(res.data.msg)
    } catch (error) {
      console.error(error);
    }finally{
      setIsFetching(false)
    }
  };

  useEffect(() => {
    fetchMessages()
  },[chat_id.id])
  if (isFetching) return <Loader/>
  return (
    <div className={styles.chatContainer}>
      {/* Messages Area */}
      <div className={styles.messages}>

        { allMessages.length > 0 ?
        allMessages.map((msg,idx) => (
          <div
            key={msg.id}
            className={`${styles.container}`}
          >
            <div className={`${styles.message} ${styles.myMessage}`}>
              {msg.user_msg}
            </div>
            <div className={`${styles.message} ${styles.botMessage}`}>

          
              {isLoading && idx === allMessages.length - 1 && <div className={styles.loading}>
              Loading
              <span className={styles.dot}></span>
              <span className={styles.dot}></span>
              <span className={styles.dot}></span>
            </div>}
              <ChatMessage text={msg.bot_response} />
            </div>

          </div>
        )): 'no chats yet'
      }
      </div>

      {/* Input Bar */}
      <div className={styles.inputBar}>
        <input
          type="text"
          className={styles.input}
          placeholder="Ask Anything..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={() => sendMessage()} className={styles.sendBtn} >
          <FaArrowRight/>
        </button>
      </div>
    </div>
  );
};

export default Messages;
