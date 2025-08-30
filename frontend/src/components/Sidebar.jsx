import React, { useDebugValue, useEffect, useState } from "react";
import styles from "./Sidebar.module.css";
import { FiLogOut, FiPlus, FiMenu, FiX } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { handleChats, HandleLogoutInfo } from "../features/authSlice";
import { Link, useNavigate } from "react-router-dom";
import NewChat from "./NewChat";
import { toast } from "react-toastify";
import axios from "axios";
import { BsThreeDotsVertical } from "react-icons/bs";

const Sidebar = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector((state) => state.Auth.user)
  const user_id = useSelector((state) => state.Auth.user_id)
  const chats = useSelector((state) => state.Auth.chats)
  const [isDelete, setIsDelete] = useState(false)
  const [option,setOption] = useState('CREATE')
  const [chat_id,setChat_id] = useState(null)
  const [currChat,setcurrChat] = useState('')
  const [activeIndex, setActiveIndex] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [conversations, setConversations] = useState([
    { id: 1, name: "Project Discussion" },
    { id: 2, name: "Hackathon Ideas" },
    { id: 3, name: "AI Chat" },
  ]);
  const [isCreating,setIsCreating] = useState(false)
  const [isOpen, setIsOpen] = useState(false);
  const handleNewChat = () => {
    setOption('CREATE')
    setIsCreating(true);
  };
  const handleEditChat = ({id, data}) => {
    console.log(chat_id);
    setOption('EDIT')
    setcurrChat(data)
    setChat_id(id)
    setIsCreating(true);
  };

  const handleCloseNewChat = () => {
    setIsCreating(false);
    setcurrChat('')
    // setChat_id(null)
    setOption(null)
  };
  const Toggle = (idx) => {
    if (activeIndex != null){
      setActiveIndex(null)
    }
    else{
      setActiveIndex(idx)
    }
  }
  const userName = "Navkirat Singh";
  const userInitial = userName.charAt(0).toUpperCase();
  const handleLogout = () => {
    dispatch(HandleLogoutInfo())
    navigate('/auth/login')
  }
  const handleDelete = async (chat_id) => {
    try {
      const res = await axios.delete(
        `http://localhost:5000/api/chat/deleteconvo/${chat_id}`,
      );

      console.log(res.data); 
      toast.success(res.data.msg)
			fetchChats()
    } catch (error) {
      console.error(error);    
    }
  };
   const fetchChats = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/chat/getconvo/${user_id}`,
      );

      console.log(res.data); // success message
      
      // alert(res.data.msg);.
      // toast.success(res.data.msg)
			dispatch(handleChats(res.data.chat))
      navigate('/')
    } catch (error) {
      console.error(error);
      // alert(error.response?.data?.error || "Signup failed");
    }
    // Add your login logic here
  };
  useEffect(() => {
    fetchChats()
  },[isCreating])
  return (
    <>
     {isCreating && (
        <div className={styles.modalOverlay}>
          <NewChat currChat={currChat} chat_id={chat_id} option={option} onClose={handleCloseNewChat} />
        </div>
      )}
      {/* Hamburger Menu for Mobile */}
      <div className={styles.hamburger} onClick={() => setIsOpen(true)}>
        <FiMenu />
      </div>

      {/* Overlay */}
      {isOpen && <div className={styles.overlay} onClick={() => setIsOpen(false)}></div>}

      <div className={`${styles.sidebar} ${isOpen ? styles.open : ""}`}>
        {/* Close button for mobile */}
        <div className={styles.closeBtn} onClick={() => setIsOpen(false)}>
          <FiX />
        </div>

        {/* User Info */}
        <div className={styles.userSection}>
          <div className={styles.userIcon}>{userInitial}</div>
          <span className={styles.userName}>{user}</span>
        </div>

        {/* New Chat Button */}
        <button className={styles.SidebarButton} onClick={handleNewChat}>
         +   New Chat
        </button>

        {/* Conversations List */}
        <div className={styles.chatList}>

          {!chats ? <p>No chats</p> : chats.map((chat,index) => (
             <Link className={styles.link} to={`/${chat.chat_id}`}>
          <div
          onClick={() => setSelectedIndex(index)}
          className={`${selectedIndex === index ? styles.selected : ''} ${styles.chatBox}`}
        >
        
            <div key={chat.chat_id} className={styles.chatItem}>
             {chat.topic}
            </div>
            <div  className={styles.Editicon}
              >
                <button className={styles.bars} onClick={() => Toggle(index)}><BsThreeDotsVertical  /></button>
                <div className={`${styles.btns} ${ activeIndex == index ? styles.show : styles.hide}`}>
                    <button onClick={() => handleDelete(chat.chat_id)} className={styles.btn1}>Delete</button>
                    <button onClick={() => handleEditChat({id: chat.chat_id,data : chat.topic})} className={styles.btn1}>Edit</button>
                  </div>
            </div>
            </div>
            </Link>
          ))}

        </div>

        {/* Logout Button */}
        <button className={styles.logoutBtn} onClick={handleLogout}>
          <FiLogOut className={styles.icon} /> Logout
        </button>
      </div>
    </>
  );
};

export default Sidebar;
