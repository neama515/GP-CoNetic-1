import React, { createContext, useState ,useContext, useEffect} from 'react'
export let userContext= createContext();
export default function UserContext({ children }) {
  console.log(children);
  
    const[token,setToken]=useState(localStorage.getItem("token"));
    
  return <userContext.Provider value={{token,setToken}}>
       { children }
  </userContext.Provider>
  
}
