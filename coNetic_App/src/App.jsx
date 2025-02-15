import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Button } from "flowbite-react";
import SignUp from "./Pages/SignUp";
import SignIn from "./Pages/SignIn";

import ProfilePage from "./Pages/ProfilePage";
import Layout from "./Components/Layout/Layout";
import Home from "./Components/Home/Home";
import ProfileEdit from "./Pages/ProfileEdit/ProfileEdit";
import UserContext from "./Components/UserContext/UserContext";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute";

function App() {
  const router = createBrowserRouter([
    {
      path: "signin",
      element: (
          <SignIn />
      ),
    },
    {
      path: "profile",
      element: (
        <ProtectedRoute>
          <ProfilePage />{" "}
        </ProtectedRoute>
      ),
    },
    {
      path: "signup",
      element: (
          <SignUp />
      ),
    },
    {
      path: "ProfileEdit",
      element: (
        <ProtectedRoute>
          <ProfileEdit />{" "}
        </ProtectedRoute>
      ),
    },
    {
      path: "",
      element: (
        <ProtectedRoute>
          <Layout />{" "}
        </ProtectedRoute>
      ),
      children: [
        {
          index: "true",
          element: (
            <ProtectedRoute>
              <Home />{" "}
            </ProtectedRoute>
          ),
        },

        // {path:"*",element:<Notfound/>},
      ],
    },
  ]);

  return (
    <UserContext>
      <RouterProvider router={ router }> </RouterProvider>
    </UserContext>
  );
}

export default App;
