import { Button, Card } from "flowbite-react";
import React from "react";
import styles from "../../CSS/Profile.module.scss";
import profile from "../../Images/profilePic.jpg";
import { Avatar, Dropdown, Navbar } from "flowbite-react";

export default function Profile_nav() {
  return (
    <div>
      <nav
        className={`flex  py-2 items-center justify-between ${styles.profile_nav} `}
      >
        <div className="flex justify-between items-center">
          <i className={`fa-solid fa-bars  px-3 ${styles.profile_nav_i} `}></i>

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
            <Dropdown.Item className="rounded-sm">
              <a href="/signin">Sign out</a>
            </Dropdown.Item>
          </Dropdown>
          {/* <Navbar.Toggle /> */}
        </div>
      </nav>
    </div>
  );
}
