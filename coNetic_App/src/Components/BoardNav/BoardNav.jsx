import React, { useState } from 'react';
import Profile_nav from '../Profile_nav/Profile_nav';
import { Link } from 'react-router-dom';

export default function BoardNav() {
  const [activeTab, setActiveTab] = useState("Board");

  const handleTabClick = (tabName) => {
    setActiveTab(tabName);
  };
  const tabs = [
    { name: "Board", path: "/Board/:projectId" },
    { name: "List", path: "/list" },
    { name: "Conversation", path: "/conversation" },
    { name: "Teams", path: "/teams" },
    { name: "Reports", path: "/reports" },
    { name: "Dashboard", path: "/dashboard" },
  ];

  return (
    <>
      <Profile_nav />
      <div className="my-1 py-2 flex justify-between text-[1rem]">
        <ul className="flex">
          {tabs.map((tab) => (
            <li key={tab.name} className="group relative mx-2 py-1 px-3">
              <Link
                to={tab.path}
                className={`cursor-pointer transition-all duration-300 
                  ${location.pathname === tab.path ? "text-[#93cee0] font-semibold" : "text-gray-800"}
                `}
              >
                {tab.name}
              </Link>
              <span className="absolute left-1/2 bottom-[-3px] w-0 h-[2px] bg-[#93cee0] transition-all duration-300 ease-in-out group-hover:w-full transform -translate-x-1/2"></span>
              {location.pathname === tab.path && (
                <span className="absolute left-0 bottom-[-3px] w-full h-[2px] bg-[#93cee0] transition-all duration-300"></span>
              )}
            </li>
          ))}
        </ul>
        <ul className="flex">
          <li className="py-1 mx-2">
            <i className="fa-solid fa-video text-[#a1d3e3] text-xl cursor-pointer"></i>
          </li>
          <li className="py-1 mx-2">
            <Link to="/calendar/id">
              <i className="fa-solid fa-calendar-days text-[#93cee0] text-xl cursor-pointer"></i>
            </Link>
          </li>
          <li className="py-1 mx-2">
            <Link to="/files">
              <i className="fa-regular fa-folder text-[#93cee0] text-xl cursor-pointer"></i>
            </Link>
          </li>
          <li className="py-1 mx-2">
            <Link to="/members/id">
              <i className="fa-solid fa-people-group text-[#93cee0] text-xl cursor-pointer"></i>
            </Link>
          </li>
        </ul>
      </div>
      <hr />
    </>
  );
}
