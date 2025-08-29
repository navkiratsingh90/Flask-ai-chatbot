import React, { useState } from 'react'
import styles from './NewChat.module.css'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { handleChats } from '../features/authSlice'
import { toast } from 'react-toastify'
import { IoMdClose } from 'react-icons/io'

const NewChat = ({onClose, option, chat_id, currChat}) => {
	const dispatch = useDispatch()
  const token = useSelector((state) => state.Auth.token)
  const user_id = useSelector((state) => state.Auth.user_id)
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    topic: currChat
  });
	const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

	const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Login data:', user_id);
    try {
      const res = await (
        option === 'CREATE'
          ? axios.post(`http://localhost:5000/api/chat/create/${user_id}`, {
              topic: formData.topic,
            }, {
              headers: { "Content-Type": "application/json" },
            })
          : axios.put(`http://localhost:5000/api/chat/edit/${chat_id}`, {
              topic: formData.topic,
            }, {
              headers: { "Content-Type": "application/json" },
            })
      );
      

      console.log(res.data); // success message
      
      // alert(res.data.msg);.
      toast.success(res.data.msg)
    } catch (error) {
      console.error(error);
      // alert(error.response?.data?.error || "Signup failed");
    }
		onClose()
    // Add your login logic here
  };
	return (
		<>
				<div className={styles.modalContainer}>
         
			<div className={styles.loginContainer}>
      <div className={styles.loginModule}>
        <div className={styles.loginHeader}> 
        <div className={styles.cross} onClick={() => onClose()}><IoMdClose size={25} /></div>
          <h1>Add topic</h1>
        </div>
        
        <form className={styles.loginForm} onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <div className={styles.inputWithIcon}>
            {/* <FaUser  className={styles.icon}/> */}
              <input 
                type="text" 
                id="topic" 
                name="topic"
                placeholder="Enter your topic" 
                value={formData.topic}
                onChange={handleChange}
                required 
              />
            </div>
          </div>
					<button type="submit" className={styles.loginButton}>Create Chat</button>
        </form>
      </div>
    </div>
		</div>
		</>
	)
}

export default NewChat