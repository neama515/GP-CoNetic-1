import { useParams, Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import Profile_nav from "../Profile_nav/Profile_nav";
import { FaVideo, FaRegFolder, FaUsers } from "react-icons/fa";
import { AiOutlineCalendar } from "react-icons/ai";

export default function BoardNav() {
  const { projectId } = useParams();
  const location = useLocation();
  const [projectName, setProjectName] = useState("");

  useEffect(() => {
    if (location.state?.projectName) {
      setProjectName(location.state.projectName);
    } else {
      setProjectName(localStorage.getItem("selectedProjectName") || "Unnamed Project");
    }
  }, [location]);


  const tabs = [
    { name: "Board", path: `/Board/${projectId}` },
    { name: "List", path: `/list/${projectId}` },
    { name: "Conversation", path: `/conversation/${projectId}` },
    { name: "Teams", path: `/teams/${projectId}` },
    { name: "Reports", path: `/reports/${projectId}` },
    { name: "Dashboard", path: `/dashboard/${projectId}` },
  ];

  
  return (
    <>
      <Profile_nav />
      <nav className="flex justify-between items-center px-6 py-3 border-b bg-white shadow-sm">
     
        <div className="text-xl font-semibold text-gray-800">{projectName}</div>
        <ul className="flex gap-6 text-[1rem]">
          {tabs.map((tab) => (
            <li key={tab.name} className="relative">
              <Link
                to={tab.path}
                className={`font-medium transition-all duration-300 ${
                  location.pathname === tab.path
                    ? "text-black font-semibold border-b-2 border-[#93cee0]"
                    : "text-gray-500 hover:text-[#93cee0]"
                }`}
              >
                {tab.name}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="flex items-center gap-6 text-xl">
          <li className="cursor-pointer">
            <FaVideo />
          </li>
          <li className="cursor-pointer">
            <Link to={`/calendar/${projectId}`}>
              <AiOutlineCalendar />
            </Link>
          </li>
          <li className="cursor-pointer">
            <Link to={`/files/${projectId}`}>
              <FaRegFolder />
            </Link>
          </li>
          <li className="cursor-pointer">
            <Link to={`/members/${projectId}`}>
              <FaUsers />
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
}
