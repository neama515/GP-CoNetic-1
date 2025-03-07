import React, { useState, useEffect } from "react";
import { MeetingProvider } from "@videosdk.live/react-sdk";
import MeetingView from "../Components/Meeting/MeetingView";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

// Function to fetch authentication token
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

// Function to create a meeting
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

// 🛠 Main MeetingApp (Includes JoinScreen Logic)
function MeetingApp() {
  const [meetingId, setMeetingId] = useState(null);
  const [authToken, setAuthToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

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

  const handleCreateMeeting = async () => {
    setLoading(true);
    const token = await getAuthToken();
    if (!token) return;

    const createdMeetingId = await createMeeting();
    if (!createdMeetingId) return;

    setMeetingId(createdMeetingId);
    setAuthToken(token);
    
    // 🔥 Redirect to the meeting URL
    navigate(`/meeting?meetingId=${createdMeetingId}`);
  };

  const onCopyMeetingLink = () => {
    if (!meetingId) {
      alert("❌ No meeting ID available to copy.");
      return;
    }

    const meetingURL = `${window.location.origin}/meeting?meetingId=${meetingId}`;

    navigator.clipboard.writeText(meetingURL)
      .then(() => {
        alert("✅ Meeting link copied to clipboard!");
      })
      .catch((err) => console.error("❌ Error copying link:", err));
  };

  const onMeetingLeave = () => {
    setMeetingId(null);
    setAuthToken(null);
    // navigate(`/`);
  };

  if (loading) {
    return <h3>🔄 Loading...</h3>;
  }

  return meetingId && authToken ? (
    <MeetingProvider
      config={{
        meetingId,
        micEnabled: true,
        webcamEnabled: true,
        name: "User",
      }}
      token={authToken}
    >
      <MeetingView meetingId={meetingId} authToken={authToken} onMeetingLeave={onMeetingLeave} />
      {/* Copy Meeting Link Button */}
      <button onClick={onCopyMeetingLink} style={styles.button}>
        📋 Copy Meeting Link
      </button>
    </MeetingProvider>
  ) : (
    <div style={styles.container}>
      <button onClick={handleCreateMeeting} style={styles.button}>
        ➕ Create New Meeting
      </button>
    </div>
  );
}

// 🎨 Styles
const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
  },
  button: {
    backgroundColor: "#7E22CE",
    color: "white",
    borderRadius: "8px",
    padding: "10px 20px",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
    marginTop: "10px",
  },
};

export default MeetingApp;
