// LoginForm.jsx
import React, { useState } from 'react';
import styles from './Login.module.css';
import { FaEye, FaEyeSlash, FaSuitcase, FaUser } from 'react-icons/fa';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { HandleToken } from '../features/authSlice';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Login = () => {
  const dispatch = useDispatch()
  const token = useSelector((state) => state.Auth.token)
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    username: '',
    password: ''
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
    console.log('Login data:', formData);
    try {
      const res = await axios.post(
        "http://localhost:5000/login",
        {
          username: formData.username,
          password: formData.password
        },
        {
          headers: {
            "Content-Type": "application/json"
          },
          withCredentials: true, // if your backend sets cookies
        }
      );
      if (res.statusText == "OK"){
        console.log(res); // success message
        dispatch(HandleToken({token: res.data.token, user: res.data.finalUser }))
        // alert(res.data.msg);.
        toast.success(res.data.msg)
      }
     
      navigate('/')
    } catch (error) {
      console.error(error);
      toast.error(error.response.data.msg)
      // alert(error.response?.data?.error || "Signup failed");
    }
    // Add your login logic here
  };

  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginModule}>
        <div className={styles.loginHeader}>
          <h1>Log In</h1>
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
          
          <div className={styles.forgotPassword}>
            <a href="#"><strong>Forgot Password?</strong></a>
          </div>
          
          <button type="submit" className={styles.loginButton}>Log in</button>
          
          <div className={styles.registerLink}>
            Don't have an account? <Link to={'/auth/signup'}>Register Now</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;