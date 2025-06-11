import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import person from '../../Images/image.png'

export default function Notification() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const dropdownRef = useRef(null);
  const [visibleCount, setVisibleCount] = useState(5);
const dropdownContentRef = useRef(null);


  useEffect(() => {
    async function fetchNotifications() {
      try {
        const response = await axios.get("http://localhost:5017/api/Notification/GetAllNotifications", {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`, // If authentication is required
          },
        });
        setNotifications(response.data);
      } catch (error) {
        console.error("Error fetching notifications:", error);
      }
    }

    fetchNotifications();
  }, []);

useEffect(() => {
  const dropdown = dropdownContentRef.current;
  if (!dropdown) return;

  function handleScroll() {
    if (dropdown.scrollTop + dropdown.clientHeight >= dropdown.scrollHeight - 10) {
      // User scrolled to bottom
      setVisibleCount((prev) => Math.min(prev + 5, notifications.length));
    }
  }

  dropdown.addEventListener("scroll", handleScroll);
  return () => dropdown.removeEventListener("scroll", handleScroll);
}, [notifications]);


  // Function to calculate "time ago"
  const timeAgo = (timestamp) => {
    const notificationTime = new Date(timestamp);
    const currentTime = new Date();
    const diffInSeconds = Math.floor((currentTime - notificationTime) / 1000);

    if (diffInSeconds < 60) {
      return `${diffInSeconds} seconds ago`;
    }
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) {
      return `${diffInMinutes} minutes ago`;
    }
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) {
      return `${diffInHours} hours ago`;
    }
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} days ago`;
  };

  return (
    <>
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          id="dropdownNotificationButton"
          className="relative inline-flex items-center text-sm font-medium text-center top-2 right-5 text-gray-500 hover:text-gray-900 focus:outline-none dark:hover:text-white dark:text-gray-400"
          type="button"
        >
          <svg className="w-5 h-5" aria-hidden="true" fill="currentColor" viewBox="0 0 14 20">
            <path d="M12.133 10.632v-1.8A5.406 5.406 0 0 0 7.979 3.57V1.1a1 1 0 0 0-2 0v2.364a5.406 5.406 0 0 0-4.154 5.262v1.8C1.867 13.018 0 13.614 0 14.807 0 15.4 0 16 .538 16h12.924C14 16 14 15.4 14 14.807c0-1.193-1.867-1.789-1.867-4.175ZM3.823 17a3.453 3.453 0 0 0 6.354 0H3.823Z"/>
          </svg>
          {notifications.length > 0 && (
            <div className="absolute block w-3 h-3 bg-red-500 border-2 border-white rounded-full -top-0.5 start-2.5 dark:border-gray-900"></div>
          )}
        </button>
        {isOpen && (
          <div id="dropdownNotification" className="fixed z-[9999] right-20 w-full max-w-sm bg-white divide-y divide-gray-100 rounded-lg shadow-sm dark:bg-gray-800 dark:divide-gray-700">
            <div className="block px-4 py-2 font-medium text-center text-gray-700 rounded-t-lg bg-gray-100 dark:bg-gray-800 dark:text-white">
              Notifications
            </div>
          <div
  className="divide-y divide-gray-100 dark:divide-gray-700 max-h-96 overflow-y-auto"
  ref={dropdownContentRef}
>
  {notifications.length > 0 ? (
    notifications.slice(0, visibleCount).map((notification) => (
      <div key={notification.id} className="flex px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700">
        <div className="shrink-0">
          <img className="rounded-full w-11 h-11" src={notification.senderImage || person} alt="Sender" />
        </div>
        <div className="w-full ps-3">
          <div className="text-gray-500 text-sm mb-1.5 dark:text-gray-400">{notification.content}</div>
          <div className="text-xs text-blue-600 dark:text-blue-500">{timeAgo(notification.time)}</div>
        </div>
      </div>
    ))
  ) : (
    <div className="text-center py-4 text-gray-500 dark:text-gray-400">No notifications</div>
  )}
</div>

            <a href="#" className="block py-2 text-sm font-medium text-center text-gray-900 rounded-b-lg bg-gray-100 hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-white">
              View all
            </a>
          </div>
        )}
      </div>
    </>
  );
}
