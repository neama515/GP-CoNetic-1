import React, { useContext, useEffect } from 'react'
import { usercontext } from "../../Components/UserContext/UserContext";

import axios from "axios";
export default function Projects() {
//       let { setToken } = useContext(usercontext);
//       let token = localStorage.getItem("token");
// function createProject(values){
// axios
//   .post("http://localhost:5017/api/Project/CreateProject", values, {
//     headers: {
//       Authorization: `Bearer ${token}`,
//       "Content-Type": "application/json",
//     },
//   })
//   .then((res) => {
//     setToken(token);
//     console.log(res);
    
//   })
//   .catch((res) => {
//     console.log(res);
//   });

// }
//  useEffect(() => {
//    if (token) {
//      createProject();
//    }
//  }, [token]);


  return <>
  hello from projects</>;
}
