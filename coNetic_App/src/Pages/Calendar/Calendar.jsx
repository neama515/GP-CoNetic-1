import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import styles from "../../CSS/Calendar/Calendar.module.scss";
import { useNavigate, useParams } from "react-router-dom";
import Profile_nav from "../../Components/Profile_nav/Profile_nav";
import { usercontext } from "../../Components/UserContext/UserContext";
import BoardNav from "../../Components/BoardNav/BoardNav";

export default function Calendar() {
  const { setToken } = useContext(usercontext);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const { id } = useParams(); // Get task ID from URL params

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hoveredEvent, setHoveredEvent] = useState(null);

  useEffect(() => {
    console.log("Task ID from URL:", id); // Debugging
    if (id) {
      fetchTasks();
    }
  }, [id]);
  

  // Fetch tasks and format for FullCalendar
  async function fetchTasks() {
    const token = localStorage.getItem("token");
  
    if (!token) {
      console.error("No token found. Please log in.");
      setError("Authentication error. Please log in again.");
      setLoading(false);
      return;
    }
  
    try {
      const response = await axios.get(
        `http://localhost:5017/api/Home/GetAllTasksUser`,
        {
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
        }
      );
  
      console.log("API Response:", response.data);
  
      // Check if the API response is an array
      if (!Array.isArray(response.data)) {
        throw new Error("Unexpected API response format");
      }
  
      const formattedTasks = response.data.map((task) => ({
        id: task.id,
        title: task.name,
        start: task.startDate ? new Date(task.startDate).toISOString() : null,
        end: task.dueDate ? new Date(task.dueDate).toISOString() : null,
        allDay: false, // Ensures it shows as a full block
        backgroundColor: "#87C2D4", 
        textColor: "#ffffff", // White text for visibility
        extendedProps: {
          description: task.description || "",
          type: task.type || "",
          projectName: task.projectName || "",
          isCompleted: task.isCompleted || false,
        },
      }));
      
  
      console.log("Formatted Events:", formattedTasks);
      setEvents(formattedTasks);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching tasks:", err.response?.data || err);
      setError("Failed to load tasks. Check authentication.");
      setLoading(false);
    }
  }
  
  
  // Run once when component mounts
  useEffect(() => {
    fetchTasks();
  }, [id]);
  const handleMouseEnter = (info) => {
    if (info.event.title) {
      const rect = info.el.getBoundingClientRect(); 
      const tooltipHeight = 40; 
  
      setHoveredEvent({
        title: info.event.title,
        assignees: info.event.extendedProps.assignees || [],
        x: rect.left + window.scrollX + rect.width / 2, 
        y: rect.top + window.scrollY - tooltipHeight - 8, 
      });
    }
  };
  
  const handleMouseLeave = () => {
    setHoveredEvent(null);
  };
  
  

  function renderEventContent(eventInfo) {
    return (
      <div className="relative">
        <p className={styles.title}>{eventInfo.event.title}</p>
      </div>
    );
  }

  return (
    <>
    <BoardNav/>
      {/* <Profile_nav /> */}
      <div className={styles.calendar}>
        {loading ? (
          <div class="text-center pt-4">
          <div role="status">
              <svg aria-hidden="true" class="inline w-10 h-10 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
                  <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
              </svg>
              <span class="sr-only">Loading...</span>
          </div>
      </div>
        ) : error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : (
          <div className="relative">
<FullCalendar
  initialView="dayGridMonth"
  headerToolbar={{
    left: "prev,next today",
    center: "title",
    right: "dayGridMonth,timeGridWeek,timeGridDay",
  }}
  plugins={[dayGridPlugin, timeGridPlugin]}
  events={events}
  eventColor={"#87C2D4"}
  eventMouseEnter={handleMouseEnter}
  eventMouseLeave={handleMouseLeave}
  views={{
    dayGridMonth: { eventTimeFormat: {} }, // No time in month view
    timeGridWeek: { eventTimeFormat: {} }, // No time in week view
    timeGridDay: { eventTimeFormat: {} } // No time in day view
  }}
  eventContent={renderEventContent} 
/>


            {/* Tailwind Tooltip */}
            {hoveredEvent && (
  <div
    className="absolute z-50 bg-gray-900 text-white text-xs px-3 py-2 rounded-lg shadow-lg transition-opacity duration-200"
    style={{
      top: hoveredEvent.y, 
      left: hoveredEvent.x,
      transform: "translate(-50%, -100%)", // Center and position above
      position: "absolute",
      maxWidth: "200px",
      whiteSpace: "nowrap",
    }}
  >
    <p className="font-semibold">{hoveredEvent.title}</p>
    <p>
      Assigned to:{" "}
      {hoveredEvent.assignees.length > 0
        ? hoveredEvent.assignees.join(", ")
        : "Me"}
    </p>
  </div>
)}

          </div>
        )}
      </div>
    </>
  );
}
