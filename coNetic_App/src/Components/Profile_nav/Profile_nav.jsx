import React, { useContext, useState, useEffect } from "react";
import styles from "../../CSS/Profile.module.scss";
import profile from "../../Images/profilePic.jpg";
import { Avatar, Button, Dropdown, Navbar } from "flowbite-react";
import { usercontext } from "../../Components/UserContext/UserContext";
import { useNavigate } from "react-router-dom";
import SideBar from "../SideBar/SideBar";
import axios from "axios";
import profile1 from "../../Images/download.jpg";

export default function Profile_nav(props) {
  const [obj, setObj] = useState(null);
  let location = props.location.pathname;
  let { setToken, token } = useContext(usercontext);
  let navigate = useNavigate();
  function logout() {
    localStorage.removeItem("token");
    setToken(null);
    navigate("/signin");
  }
  function profileInfo() {
    axios
      .get(`http://localhost:5017/api/Profile/GetProfile`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setToken(token);

        setObj(res.data);
      })
      .catch((res) => {
        console.log(res);
      });
  }

  useEffect(() => {
    profileInfo();
  }, []);

  return (
    <div>
      <nav
        className={`flex  py-2 items-center justify-between ${styles.profile_nav} `}
      >
        <div className="flex justify-between items-center">
          <SideBar />

          {location == "/projects" ? (
            <span className="flex self-center justify-self-end whitespace-nowrap text-xl font-semibold dark:text-white">
              Projects
            </span>
          ) : (
            <span className="flex self-center justify-self-end whitespace-nowrap text-xl font-semibold dark:text-white"></span>
          )}
          {location == "/ProfileEdit" ? (
            <span className="flex self-center justify-self-end whitespace-nowrap text-xl font-semibold dark:text-white">
              Projects
            </span>
          ) : (
            <span className="flex self-center justify-self-end whitespace-nowrap text-xl font-semibold dark:text-white"></span>
          )}
          {location == "/" ? (
            <span className="flex self-center justify-self-end whitespace-nowrap text-xl font-semibold dark:text-white">
              Profile
            </span>
          ) : (
            <span className="flex self-center justify-self-end whitespace-nowrap text-xl font-semibold dark:text-white"></span>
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
