import React, { useState, useEffect, useContext } from "react";
import { MeetingProvider } from "@videosdk.live/react-sdk";
import MeetingView from "../Components/Meeting/MeetingView";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import meeting2 from "../Images/meeting2.jpg";
import { FaPlus } from 'react-icons/fa';
import style from "../CSS/Meeting/Meeting.module.scss";
import { usercontext } from "../Components/UserContext/UserContext";
import BoardNav from '../Components/BoardNav/BoardNav';

/**
 * Fetches authentication token from backend
 * @returns {Promise<string|null>} Auth token or null if failed
 */
export const getAuthToken = async () => {
  try {
    const userToken = localStorage.getItem("token");
    if (!userToken) {
      console.error("❌ No user token found in localStorage.");
      return null;
    }

    const res = await fetch("http://localhost:5017/api/Meeting/getToken", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${userToken}`,
      },
    });

    if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);

    const data = await res.json();
    console.log("✅ Token Retrieved:", data.token);
    return data.token;
  } catch (err) {
    console.error("❌ Error fetching token:", err);
    return null;
  }
};

/**
 * Creates a new meeting
 * @returns {Promise<string|null>} Meeting ID or null if failed
 */
export const createMeeting = async () => {
  const userAuthToken = localStorage.getItem("token");
  if (!userAuthToken) {
    console.error("❌ Missing User Authentication Token.");
    return null;
  }

  const requestBody = JSON.stringify({ name: "Test Meeting" });

  const res = await fetch("http://localhost:5017/api/Meeting/CreateMeeting", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${userAuthToken}`,
      "Content-Type": "application/json",
    },
    body: requestBody,
  });

  if (!res.ok) {
    console.error("❌ Failed to create meeting. Status:", res.status);
    return null;
  }

  const data = await res.json();
  console.log("✅ Meeting Created! Meeting ID:", data.meetingId);
  return data.meetingId;
};

/**
 * Main Meeting App Component
 * Handles meeting creation/joining logic
 */
function MeetingApp() {
  const [meetingId, setMeetingId] = useState(null);
  const [authToken, setAuthToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useContext(usercontext);

  // Check for meeting ID in URL params
  useEffect(() => {
    const urlMeetingId = searchParams.get("meetingId");

    console.log("🔎 Checking URL Meeting ID:", urlMeetingId);

    if (urlMeetingId && !meetingId) {
      getAuthToken().then((token) => {
        if (token) {
          console.log("✅ Auto-joining meeting:", urlMeetingId);
          setMeetingId(urlMeetingId);
          setAuthToken(token);
        }
      });
    }
    setLoading(false);
  }, [searchParams]);

  /**
   * Handles meeting creation
   */
  const handleCreateMeeting = async () => {
    setLoading(true);
    const token = await getAuthToken();
    if (!token) return;

    const createdMeetingId = await createMeeting();
    if (!createdMeetingId) return;

    setMeetingId(createdMeetingId);
    setAuthToken(token);
    navigate(`/meeting?meetingId=${createdMeetingId}`);
  };

  /**
   * Copies meeting link to clipboard
   */
  const onCopyMeetingLink = () => {
    if (!meetingId) {
      alert("❌ No meeting ID available to copy.");
      return;
    }

    const meetingURL = `${window.location.origin}/meeting?meetingId=${meetingId}`;
    navigator.clipboard.writeText(meetingURL)
      .then(() => {
        alert("✅ Meeting link copied to clipboard");
      })
      .catch((err) => {
        console.error("❌ Error copying link:", err);
        alert("❌ Failed to copy link.");
      });
  };

  /**
   * Handles meeting leave
   */
  const onMeetingLeave = () => {
    setMeetingId(null);
    setAuthToken(null);
    navigate("/meeting");
  };

  if (loading) {
    return (
      <div className={style.loadingContainer}>
        <div className={style.spinner}></div>
        <h3 className={style.loadingText}>Loading...</h3>
      </div>
    );
  }

  return meetingId && authToken ? (
    <MeetingProvider
      config={{
        meetingId,
        micEnabled: false,
        webcamEnabled: false,
        name: user?.fullName || "Guest",
      }}
      token={authToken}
    >
      <MeetingView 
        meetingId={meetingId} 
        onMeetingLeave={onMeetingLeave} 
        onCopyMeetingLink={onCopyMeetingLink}
        userId={user?.id}
        hostId={user?.id} // Passing hostId same as userId for the kick logic
        hostEmail={user?.email}
      />
    </MeetingProvider>
  ) : (
    <>
      <BoardNav />
      <div className="flex justify-center items-center gap-56">
        <img src={meeting2} alt="meeting room" className="w-[50%] my-16 rounded-xl" />
        <button onClick={handleCreateMeeting} className={`${style.create_btn}`}>
          <div className="flex justify-center items-center gap-2">
            <FaPlus /> <span>Create New Meeting</span>
          </div>
        </button>
      </div>
    </>
  );
}

export default MeetingApp;