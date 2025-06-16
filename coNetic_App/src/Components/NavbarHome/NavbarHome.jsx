"use client";
import React, { useState } from "react";
import { IoIosNotifications, IoMdArrowDropdown } from "react-icons/io";
import  {FaGlobe} from "react-icons/fa";
import  "../../CSS/Navbar/NavbarHome.scss";
import logoH from "../../Images/LogoHome.jpg";
import communication from "../../Images/communication.png";
import collaboration from "../../Images/collaboration.png";
import coordination from "../../Images/coordination.png";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFeaturesOpen, setIsFeaturesOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [clicked, setClicked] = useState(false)
  return (
    <>
      <nav className="bg-white shadow-md border-b border-gray-200 ">
        <div className="flex  justify-between px-6 py-3  ml-auto">
        
          <a href="/">
            <img src={logoH} alt="logo" className="h-14" />
          </a>
          
          <ul id="con" className={clicked ? "#con active" : "#con"} >
            <li className="relative ">
              <button
                onClick={() => setIsFeaturesOpen(!isFeaturesOpen)}
                className="flex items-center text-gray-700 hover:text-black px-4 py-2 active"
              >
                Features <IoMdArrowDropdown className="ml-1" />
              </button>

              {isFeaturesOpen && (
                <div className="absolute left-0 mt-2 w-[700px] bg-white  border-[3px] border-black shadow-lg rounded-md z-50 p-6 flex justify-center">
                  <div className="grid grid-cols-3 gap-6">
                 
                    <div className=" pr-4 border-r-[3px] border-black">
                      <h3 className="text-md font-bold text-black flex items-center">
                        <img src={communication} className="w-6 h-6 mr-2" alt="communication" />
                        Communication
                      </h3>
                      <ul className="mt-2 space-y-2 text-sm text-gray-700">
                        <li><a href="#msg" className="hover:text-[#5DCCDB]">Instant messaging</a></li>
                        <li><a href="#convo" className="hover:text-[#5DCCDB]">Project conversation</a></li>
                        <li><a href="#vid" className="hover:text-[#5DCCDB]">Video conference</a></li>
                      </ul>
                    </div>

                    <div className="border-r-[3px] border-black">
                      <h3 className="text-md font-bold text-black flex items-center">
                        <img src={collaboration} className="w-6 h-6 mr-2" alt="collaborate" />
                        Collaboration
                      </h3>
                      <ul className="mt-2 space-y-2 text-sm text-gray-700">
                        <li><a href="#wboard" className="hover:text-[#5DCCDB]">Shared whiteboard</a></li>
                        <li><a href="#wiki" className="hover:text-[#5DCCDB]">Wikis</a></li>
                      </ul>
                    </div>

                   
                    <div className="pl-4 ">
                      <h3 className="text-md font-bold text-black flex items-center">
                        <img src={coordination} className="w-6 h-6 mr-2" alt="coordination" />
                        Coordination
                      </h3>
                      <ul className="mt-2 space-y-2 text-sm text-gray-700  grid grid-cols-2 gap-3">
                        <li><a href="#calendar" className="hover:text-[#5DCCDB]">Group calendar</a></li>
                        <li><a href="#dashboard" className="hover:text-[#5DCCDB]">Dashboard</a></li>
                        <li><a href="#board" className="hover:text-[#5DCCDB]">Board view</a></li>
                        <li><a href="#list" className="hover:text-[#5DCCDB]">List view</a></li>
                        <li><a href="#gantt" className="hover:text-[#5DCCDB]">Gantt chart</a></li>
                        <li><a href="#report" className="hover:text-[#5DCCDB]">Reports</a></li>
                        <li><a href="#files" className="hover:text-[#5DCCDB]">Files Archive</a></li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </li>

            <li><a href="/" className="text-gray-700 hover:text-black active">Pricing</a></li>
            <li><a href="/EditProfile" className="text-gray-700 hover:text-black active">About</a></li>

         
            <li className="relative">
              <button
                onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                className="flex items-center text-gray-700 hover:text-black px-4 py-2 active"
              >
                <FaGlobe className="mr-2 " /> English <IoMdArrowDropdown className="ml-1" />
              </button>

              {isLanguageOpen && (
                <div className="absolute left-0 mt-2 w-40 bg-white border border-gray-200 shadow-lg rounded-md z-50">
                  <ul className="py-2 text-sm text-gray-700">
                    <li><a href="#" className="block px-4 py-2 hover:bg-gray-100">English</a></li>
                    <li><a href="#" className="block px-4 py-2 hover:bg-gray-100">عربي</a></li>
                  </ul>
                </div>
              )}
            </li>

               
                <li><a href="/signin" className="text-gray-700 hover:text-black">Login</a></li>
                <li><a href="/signup" className=" px-4 py-2 rounded-md nav_btn">Get Started</a></li>
 
          
          </ul>
        </div>
      </nav>
    </>
  );
}
