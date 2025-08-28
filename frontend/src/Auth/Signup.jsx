import React, { useState } from "react";
import styles from "./Login.module.css";
import axios from 'axios'
import { FaEye, FaEyeSlash, FaMailBulk, FaSuitcase, FaUser } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Signup = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    email: ''
  });
  const [passShown,setPassShown] = useState(false);
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username || !email || !password) {
      setError("All fields are required!");
      setSuccess("");
      return;
    }

    // For demo: simple validation
    if (!formData.email.includes("@")) {
      setError("Please enter a valid email!");
      setSuccess("");
      return;
    }
    try {
      const res = await axios.post(
        "http://localhost:5000/signup",
        { username: formData.username, email: formData.email, password: formData.password },
        {
          headers: {
            "Content-Type": "application/json"
          },
          withCredentials: true, // if your backend sets cookies
        }
      );

      console.log(res.data); // success message
      toast.success(res.data.msg)
      navigate('/auth/login')
    } catch (error) {
      console.error(error);
      // alert(error.response?.data?.error || "Signup failed");
    }
    // console.log({ username, email, password });

    // Clear fields
    setUsername("");
    setEmail("");
    setPassword("");
  };

  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginModule}>
        <div className={styles.loginHeader}>
          <h1>Sign up</h1>
        </div>
        
        <form className={styles.loginForm} onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <div className={styles.inputWithIcon}>
            <FaUser  className={styles.icon}/>
              <input 
                type="text" 
                id="username" 
                name="username"
                placeholder="Enter your username" 
                value={formData.username}
                onChange={handleChange}
                required 
              />
            </div>
          </div>
          <div className={styles.formGroup}>
            <div className={styles.inputWithIcon}>
            <FaMailBulk  className={styles.icon}/>
              <input 
                type="text" 
                id="email" 
                name="email"
                placeholder="Enter your email" 
                value={formData.email}
                onChange={handleChange}
                required 
              />
            </div>
          </div>
          
          <div className={styles.formGroup}>
            <div className={styles.inputWithIcon}>
            <FaSuitcase className={styles.icon} />
            <span className={styles.btn} onClick={() => setPassShown(prev => !prev)}>
            {passShown ? <FaEye  className={styles.eye}/> : <FaEyeSlash className={styles.eye}/>}
            </span>
              <input 
                type={passShown ? "text":"password"}
                id="password" 
                name="password"
                placeholder="Enter your password" 
                value={formData.password}
                onChange={handleChange}
                required 
              />
            </div>
          </div>
          
          
          <button type="submit" className={styles.loginButton}>sign up</button>
          
          <div className={styles.registerLink}>
            Don't have an account? <Link to={'/auth/login'}>Register Now</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
