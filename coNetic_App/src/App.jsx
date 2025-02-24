import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './App.css';
import React from "react";
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import { ToastContainer } from 'react-toastify';
import { Button } from "flowbite-react";
import SignUp from './Pages/SignUp';
import SignIn from './Pages/SignIn';
import ProfilePage from './Pages/ProfilePage';
import Layout from './Components/Layout/Layout';
import Home from './Components/Home/Home';
import ProfileEdit from './Pages/ProfileEdit/ProfileEdit';
import Usercontext from './Components/UserContext/UserContext';
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute';
import AddInformation from './Pages/AddInformation/AddInformation';
import ForgetPassword from './Pages/ForgetPassword/ForgetPassword';
import VerifyCode from './Pages/VerifyCode/VerifyCode';
import ResetPassword from './Pages/ResetPassword/ResetPassword';
import Projects from './Pages/Projects/Projects';
import Connections from './Components/Connections/Connections';
import FriendsRequests from './Components/Connections/FriendsRequests';
import BlockedUsers from './Components/Connections/BlockedUsers';
import MyTasks from './Pages/MyTasks/MyTasks';
import Members from './Pages/Members/Members';
import Calendar from './Pages/Calendar/Calendar';
import { jwtDecode } from "jwt-decode";
import Board from './Pages/Board/Board';


// ✅ Replace this with your actual Google Client ID
const GOOGLE_CLIENT_ID = "880863870116-tarqejl8oj6phvimduii7k5p91edd9dp.apps.googleusercontent.com";
import Files from './Pages/Files/Files';

function App() {

  // Function to handle Google sign-in success
  const handleGoogleSuccess = (response) => {
    const credential = response.credential;
    const user = jwtDecode(credential);
    console.log("Google User:", user);
   
  };

  const router = createBrowserRouter([
    { path: "/signin", element: <SignIn /> },
    { path: "/profile", element: <ProtectedRoute><ProfilePage /></ProtectedRoute> },
    { path: "/projects", element: <ProtectedRoute><Projects /></ProtectedRoute> },
    { path: "/connections", element: <ProtectedRoute><Connections /></ProtectedRoute> },
    { path: "/requests", element: <ProtectedRoute><FriendsRequests /></ProtectedRoute> },
    { path: "/blocks", element: <ProtectedRoute><BlockedUsers /></ProtectedRoute> },
    { path: "/members/:projectId", element: <ProtectedRoute><Members /></ProtectedRoute> },
    { path: "/calendar/:id", element: <ProtectedRoute><Calendar /></ProtectedRoute> },
    { path: "/Board/:projectId", element: <ProtectedRoute><Board/> </ProtectedRoute> },
    { path: "/signup", element: <SignUp /> },
    { path: "/addinfo", element: <AddInformation /> },
    { path: "/ForgetPassword", element: <ForgetPassword /> },
    { path: "/VerifyCode", element: <VerifyCode /> },
    { path: "/ResetPassword", element: <ResetPassword /> },
    { path: "/files", element: <Files/> },
    { path: "/tasks", element: <MyTasks/> },
    { path: "/ProfileEdit", element: <ProtectedRoute><ProfileEdit /></ProtectedRoute> },
    { path: "/Board", element: <ProtectedRoute><Board /></ProtectedRoute> },
    { path: "/", element: <Layout />, children: [
        { index: true, element: <Home /> },
    ]}
  ]);
  
  
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <Usercontext>
        <RouterProvider router={router} />
        <ToastContainer />

        {/* Google Sign-In Button */}
        {/* <div className="google-login-container">
          <h3>Sign in with Google</h3>
          <GoogleLogin onSuccess={handleGoogleSuccess} onError={() => console.log("Google Sign-In Failed")} />
        </div> */}

      </Usercontext>
    </GoogleOAuthProvider>
  );
}

export default App;
