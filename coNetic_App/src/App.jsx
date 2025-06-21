import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./App.css";
import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import { ToastContainer } from "react-toastify";
import { Button,  } from "flowbite-react";
import SignUp from "./Pages/SignUp";
import SignIn from "./Pages/SignIn";
import ProfilePage from "./Pages/ProfilePage";
import Layout from "./Components/Layout/Layout";
import Home from "./Components/Home/Home";
import ProfileEdit from "./Pages/ProfileEdit/ProfileEdit";
import Usercontext from "./Components/UserContext/UserContext";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute";
import AddInformation from "./Pages/AddInformation/AddInformation";
import ForgetPassword from "./Pages/ForgetPassword/ForgetPassword";
import VerifyCode from "./Pages/VerifyCode/VerifyCode";
import ResetPassword from "./Pages/ResetPassword/ResetPassword";
import Projects from "./Pages/Projects/Projects";
import Connections from "./Components/Connections/Connections";
import FriendsRequests from "./Components/Connections/FriendsRequests";
import BlockedUsers from "./Components/Connections/BlockedUsers";
import MyTasks from "./Pages/MyTasks/MyTasks";
import Members from "./Pages/Members/Members";
import Calendar from "./Pages/Calendar/Calendar";
import { jwtDecode } from "jwt-decode";
import Board from "./Pages/Board/Board";
import Teams from "./Components/Teams/Teams";
import Files from './Pages/Files/Files';
import BoardNav from './Components/BoardNav/BoardNav';
import Dashboard from './Pages/Dashboard/Dashboard';
import NoFound from './Components/NoFound/NoFound';
import List from "./Pages/List/List";
import Conversations from "./Pages/Conversations/Conversations";
import Reports from "./Pages/Reports/Reports";
import Meeting from "./Pages/Meeting";
import { SiFreelancer } from "react-icons/si";
import FindFreelancer from "./Pages/FindFreelancer/FindFreelancer";
import InviteFreelancer from "./Pages/InviteFreelancer/InviteFreelancer";

import Jobs from "./Pages/Jobs/Jobs";
import AppliedUsers from "./Components/Applied_Users/AppliedUsers";
import MyJobs from "./Components/MyJobs/MyJobs";
import ClientJobs from "./Pages/ClientJobs/ClientJobs";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import GantChart from "./Components/GantChart/GantChart";

const queryClient = new QueryClient();


const GOOGLE_CLIENT_ID =
  "880863870116-tarqejl8oj6phvimduii7k5p91edd9dp.apps.googleusercontent.com";

function App() {
  const handleGoogleSuccess = (response) => {
    const credential = response.credential;
    const user = jwtDecode(credential);
    console.log("Google User:", user);
  };

  const router = createBrowserRouter([
    { path: "/signin", element: <SignIn /> },
    {
      path: "/profile",
      element: (
        <ProtectedRoute>
          <ProfilePage />
        </ProtectedRoute>
      ),
    },
    {
      path: "/profile/:id",
      element: (
        <ProtectedRoute>
          <ProfilePage />
        </ProtectedRoute>
      ),
    },
    {
      path: "/projects",
      element: (
        <ProtectedRoute>
          <Projects />
        </ProtectedRoute>
      ),
    },
    {
      path: "/connections",
      element: (
        <ProtectedRoute>
          <Connections />
        </ProtectedRoute>
      ),
    },
    {
      path: "/requests",
      element: (
        <ProtectedRoute>
          <FriendsRequests />
        </ProtectedRoute>
      ),
    },
    {
      path: "/blocks",
      element: (
        <ProtectedRoute>
          <BlockedUsers />
        </ProtectedRoute>
      ),
    },
    {
      path: "/members/:projectId",
      element: (
        <ProtectedRoute>
          <Members />
        </ProtectedRoute>
      ),
    },
    {
      path: "/teams/:projectId",
      element: (
        <ProtectedRoute>
          {" "}
          <Teams />{" "}
        </ProtectedRoute>
      ),
    },
    {
      path: "/calendar/:projectId",
      element: (
        <ProtectedRoute>
          <Calendar />
        </ProtectedRoute>
      ),
    },
    {
      path: "/Board/:projectId",
      element: (
        <ProtectedRoute>
          <Board />
        </ProtectedRoute>
      ),
    },
    {
      path: "/List/:projectId",
      element: (
        <ProtectedRoute>
          <List />
        </ProtectedRoute>
      ),
    },
    {
      path: "/Reports/:projectId",
      element: (
        <ProtectedRoute>
          <Reports />
        </ProtectedRoute>
      ),
    },
    {
      path: "/dashboard/:projectId",
      element: (
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      ),
    },
    {
      path: "/jobs",
      element: (
        <ProtectedRoute>
          <Jobs/>
        </ProtectedRoute>
      ),
    },
    { path: "/signup", element: <SignUp /> },
    { path: "/addinfo", element: <AddInformation /> },
    { path: "/ForgetPassword", element: <ForgetPassword /> },
    { path: "/VerifyCode", element: <VerifyCode /> },
    { path: "/ResetPassword", element: <ResetPassword /> },
    { path: "/files/:projectId", element: <Files/> },
    { path: "/tasks", element: <MyTasks/> },
    { path: "/boardNav/:projectId", element: <BoardNav/> },
    { path: "/ProfileEdit", element: <ProtectedRoute><ProfileEdit /></ProtectedRoute> },
    { path: "/conversations", element: <ProtectedRoute><Conversations/></ProtectedRoute> },
    { path: "/FindFreelancers", element: <ProtectedRoute><FindFreelancer/></ProtectedRoute> },
    { path: "/client-jobs", element: <ProtectedRoute><ClientJobs/></ProtectedRoute> },
    { path: "/applied-users/:jobId", element: <ProtectedRoute><AppliedUsers/></ProtectedRoute> },
    { path: "/Recommend-users", element: <ProtectedRoute><InviteFreelancer/></ProtectedRoute> },
    { path: "/meeting/:meetingId?", element: <ProtectedRoute><Meeting/></ProtectedRoute> },
    { path: "/GantChart/:projectId", element: <ProtectedRoute><GantChart/></ProtectedRoute> },
    { path: "*", element: <ProtectedRoute><NoFound /></ProtectedRoute> },
    { path: "/", element: <Layout />, children: [
        { index: true, element: <Home /> },
    ]}
  ]);

  

  
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <Usercontext>
         <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <ToastContainer />
        </QueryClientProvider>
      </Usercontext>
    </GoogleOAuthProvider>
  );
}

export default App;
