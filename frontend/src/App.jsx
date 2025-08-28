import { RouterProvider, createBrowserRouter } from "react-router-dom";

import Login from './Auth/Login';
import Signup from './Auth/Signup';
import Layout from './Layout';
import Auth from "./Auth/Auth";
import s from './App.module.css'
import Sidebar from './components/Sidebar';
import Messages from './components/Messages';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Provider } from "react-redux";
import store from "./store/Store";
import HomePage from "./components/Home";

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout/>,
    children: [
      {
        path: '/',
        element: <HomePage/>
      },
      {
        path: '/:id',
        element: <Messages/>
      }
    ]
  },
  {
    path: '/auth',
    element: <Auth/>,
    children: [
      {
        path: 'login',
        element: <Login/>
      },
      {
        path: 'signup',
        element: <Signup/>
      }
    ]
  }
]);

function App() {
  return (
    <>
    <ToastContainer 
      autoClose={2000} // 2 seconds (default is 5000ms)
      position="top-right"
    />
        <Provider store={store}>
       <RouterProvider router={router}/>
       </Provider>
    </>
  );
}

export default App;