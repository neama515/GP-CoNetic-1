import { Button, Card } from "flowbite-react";
import React ,{useContext , useState} from "react";
import styles from "../../CSS/Profile.module.scss";
import profile from "../../Images/profilePic.jpg";
import { Avatar, Dropdown, Navbar } from "flowbite-react";
import { usercontext } from "../../Components/UserContext/UserContext";
import {  useNavigate } from "react-router-dom";
import SideBar from "../SideBar/SideBar";

export default function Profile_nav() {

    let { setToken, token } = useContext(usercontext);
let navigate=useNavigate()
  function logout() {
    localStorage.removeItem("token")
    setToken(null)
    navigate("/signin")
  }
  return (
    <div>
      <nav
        className={`flex  py-2 items-center justify-between ${styles.profile_nav} `}
      >
        <div className="flex justify-between items-center">
              <SideBar />
          

          <span className="flex self-center justify-self-end whitespace-nowrap text-xl font-semibold dark:text-white">
            Profile
          </span>
        </div>
        <div className=" md:order-2 flex justify-between px-2 drop">
          <img
            src={profile}
            alt="profilePic"
            className="rounded-full w-10 h-10"
          />
          <Dropdown arrowIcon={true} inline className="px-2">
            <Dropdown.Item className="rounded-sm justify-center">
              <a href="/profile">Profile</a>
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
