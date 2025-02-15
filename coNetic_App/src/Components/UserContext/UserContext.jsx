import React, { createContext, useState ,useContext} from 'react'
export let usercontext= createContext();
export default function UserContext({children}) {
    const[token,setToken]=useState(null);
  return <usercontext.Provider value={{token,setToken}}>
{children}
  </usercontext.Provider>
  
}
