import React, { createContext, useState ,useContext, useEffect} from 'react'
export let usercontext= createContext();
// const [user, setUser] = useState(null);
export default function UserContext({children}) {

    const[token,setToken]= useState(localStorage.getItem("token"));
    
  return <usercontext.Provider value={{token,setToken}}>
{children}
  </usercontext.Provider>
  

}
