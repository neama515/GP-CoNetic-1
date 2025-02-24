import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import '@fortawesome/fontawesome-free/css/all.min.css';
import './App.css'
import React from "react";
import { createBrowserRouter,RouterProvider } from 'react-router-dom';
import { Button } from "flowbite-react";
import SignUp from './Pages/SignUp';
import SignIn from './Pages/SignIn';
import ProfilePage from './Pages/ProfilePage';
import Layout from './Components/Layout/Layout';
import Home from './Components/Home/Home';
import ProfileEdit from './Pages/ProfileEdit/ProfileEdit';
import Usercontext from './Components/UserContext/UserContext';
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute';
import { ToastContainer } from 'react-toastify';
import AddInformation from './Pages/AddInformation/AddInformation';
import ForgetPassword from './Pages/ForgetPassword/ForgetPassword';
import VerifyCode from './Pages/VerifyCode/VerifyCode';
import ResetPassword from './Pages/ResetPassword/ResetPassword';
import Projects from './Pages/Projects/Projects';
import Connections from './Components/Connections/Connections';
import FriendsRequests from './Components/Connections/FriendsRequests';
import BlockedUsers from './Components/Connections/BlockedUsers';
import MyTasks from './Pages/MyTasks/MyTasks';
import Board from './Pages/Board/Board';
import Files from './Pages/Files/Files';

function App() {

  const router = createBrowserRouter([

    { path: "/signin", element: <SignIn /> },
    { path: "/profile", element: <ProtectedRoute><ProfilePage /></ProtectedRoute> },
    { path: "/projects", element: <ProtectedRoute><Projects /></ProtectedRoute> },
    { path: "/connections", element: <ProtectedRoute><Connections /></ProtectedRoute> },
    { path: "/requests", element: <ProtectedRoute><FriendsRequests /></ProtectedRoute> },
    { path: "/blocks", element: <ProtectedRoute><BlockedUsers /></ProtectedRoute> },
    { path: "/signup", element: <SignUp /> },
    { path: "/addinfo", element: <AddInformation /> },
    { path: "/ForgetPassword", element: <ForgetPassword /> },
    { path: "/VerifyCode", element: <VerifyCode /> },
    { path: "/ResetPassword", element: <ResetPassword /> },
    { path: "/files", element: <Files/> },


    { path: "/tasks", element: <MyTasks/> },

    { path: "/ProfileEdit", element: <ProtectedRoute><ProfileEdit /></ProtectedRoute> },
    { path: "/Board", element: <ProtectedRoute><Board /></ProtectedRoute> },

    { path: "/Board", element: <Board /> },

    { path: "/", element: <Layout />, children: [
        { index: true, element: <Home /> },
        // { path: "*", element: <NotFound /> },
    ]}
  
   
  ])
  
  return (
    <>
    <Usercontext>
    <RouterProvider router={router}> </RouterProvider>
    <ToastContainer/>
    </Usercontext>
    </>
  )
}

export default App
