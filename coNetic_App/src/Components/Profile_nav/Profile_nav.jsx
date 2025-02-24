import React ,{useContext , useState , useEffect} from "react";
import styles from "../../CSS/Profile.module.scss";
import profile from "../../Images/profilePic.jpg";
import { Avatar, Dropdown, Navbar } from "flowbite-react";
import { usercontext } from "../../Components/UserContext/UserContext";
import {  Link, useNavigate } from "react-router-dom";
import SideBar from "../SideBar/SideBar";
import axios from "axios";
import profile1 from "../../Images/download.jpg";

export default function Profile_nav() {
   const [obj, setObj] = useState(null);
   const [navobj, setObjnav] = useState(null);
    let { setToken, token } = useContext(usercontext);
let navigate=useNavigate()
  function logout() {
    localStorage.removeItem("token")
    localStorage.removeItem("name")
    localStorage.removeItem("proj1")
    localStorage.removeItem("proj2")
    localStorage.removeItem("email")
    setToken(null)
    navigate("/signin")
  }
   function profileInfo() {
      axios
        .get(`http://localhost:5017/api/Profile/GetProfile`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          setToken(token);
         
setObjnav(res.data)
          setObj(res.data);
        })
        .catch((res) => {
          console.log(res);
        });
    } 
    
    useEffect(() => {
      profileInfo();
               
    }, [])
  
  return (
    <div>
      <nav
        className={`flex  py-2 items-center justify-between ${styles.profile_nav} `}
      >
        <div className="flex justify-between items-center">
          <SideBar proj={obj} />
          {location.pathname == "/projects" ? (
            <span className="flex self-center justify-self-end whitespace-nowrap text-2xl font-semibold dark:text-white">
              Projects
            </span>
          ) : (
            <span className="flex self-center justify-self-end whitespace-nowrap text-2xl font-semibold dark:text-white"></span>
          )}
          {location.pathname == "/profile" ? (
            <span className="flex self-center justify-self-end whitespace-nowrap text-2xl font-semibold dark:text-white">
              Profile
            </span>
          ) : (
            <span className="flex self-center justify-self-end whitespace-nowrap text-2xl font-semibold dark:text-white"></span>
          )}
          {location.pathname == "/ProfileEdit" ? (
            <span className="flex self-center justify-self-end whitespace-nowrap text-2xl font-semibold dark:text-white">
              Profile Edit
            </span>
          ) : (
            <span className="flex self-center justify-self-end whitespace-nowrap text-2xl font-semibold dark:text-white"></span>
          )}
          {location.pathname == "/tasks" ? (
            <span className="flex self-center justify-self-end whitespace-nowrap text-2xl font-semibold dark:text-white">
              Tasks
            </span>
          ) : (
            <span className="flex self-center justify-self-end whitespace-nowrap text-2xl font-semibold dark:text-white"></span>
          )}
        </div>
        <div className=" md:order-2 flex justify-between px-2 drop">
          {obj?.image ? (
            <img
              src={obj?.image}
              alt="profilePic"
              className="rounded-full w-10 h-10"
            />
          ) : (
            <img
              src={profile1}
              alt="profilePic"
              className="rounded-full object-cover w-10 h-10 place-self-center"
            />
          )}
          <Dropdown arrowIcon={true} inline className="px-2">
            <Dropdown.Item className="rounded-sm justify-center">
              <Link to="/profile">Profile</Link>
            </Dropdown.Item>
            <Dropdown.Divider />
            <Dropdown.Item className="rounded-sm" onClick={logout}>
              Sign out
            </Dropdown.Item>
          </Dropdown>
          {/* <Navbar.Toggle /> */}
        </div>
      </nav>
    </div>
  );
}
