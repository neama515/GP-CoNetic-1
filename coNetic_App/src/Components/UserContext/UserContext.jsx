import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export let usercontext = createContext();

export default function UserContext({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function fetchUserProfile() {
      if (token) {
        try {
          const response = await axios.get("http://localhost:5017/api/Profile/GetProfile", {
            headers: { Authorization: `Bearer ${token}` },
          });
          setUser(response.data); 
        } catch (err) {
          console.error("Error fetching user profile:", err.response?.data || err);
          setUser(null);
        }
      }
    }

    fetchUserProfile();
  }, [token]);

  return (
    <usercontext.Provider value={{ token, setToken, user }}>
      {children}
    </usercontext.Provider>
  );
}
