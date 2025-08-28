import {React, useEffect} from 'react'
import Sidebar from './components/Sidebar'
import Messages from './components/Messages'
import s from './App.module.css'
import { Outlet, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { handleUsers } from './features/authSlice'
import axios from 'axios'

const Layout = () => {
  const dispatch = useDispatch()
  const user_id = useSelector((state) => state.Auth.user_id)
  const token = useSelector((state) => state.Auth.token)
  const navigate = useNavigate()
  const fetchUser = async () => {
    console.log(token);
    try {
      const res = await axios.get(
        `http://localhost:5000/getUser/${user_id}`,)

      console.log(res.data); // success message
			dispatch(handleUsers(res.data.user))
      // navigate('/')
    } catch (error) {
      console.error(error);
      // alert(error.response?.data?.error || "Signup failed");
    }
    // Add your login logic here
  };
  useEffect(() => {
    if (!token) {
      navigate('/auth/login');
    } else {
      fetchUser();
    }
  }, [token, navigate]);
  
	return (
			<>
			<div className={s.main}>
     <div className={s.left}>
     <Sidebar/>
     </div>
     <div className={s.side}>
      <Outlet/>
     </div>
      </div> 
			</>
	)
}

export default Layout