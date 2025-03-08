import React, { useState } from "react";
import { useMeeting } from "@videosdk.live/react-sdk";
import ParticipantView from "./ParticipantView";
import axios from "axios";
import Whiteboard from '../Whiteboard/Whiteboard'; // ✅ Import Whiteboard Component
function MeetingView(props) {
  const [joined, setJoined] = useState(null);
  //Get the method which will be used to join the meeting.
  //We will also get the participants list to display all participants
  const { join, participants } = useMeeting({
    //callback for when meeting is joined successfully
    onMeetingJoined: () => {
      setJoined("JOINED");
    },
    //callback for when meeting is left
    onMeetingLeft: () => {
      props.onMeetingLeave();
    },
  });
  const joinMeeting = () => {
    setJoined("JOINING");
    join();
  };

  const onCopyMeetingLink = () => {
    navigator.clipboard.writeText(
      "http://localhost:5173/meeting?meetingId=" + meetingId
    );
  };

//   const meeting = useMeeting();
// console.log("Available methods in meeting:", meeting);


  return (
    <div className="container">
      <h3>Meeting Id: {props.meetingId}</h3>
      {joined && joined == "JOINED" ? (
        <div>
          <Controls />
          <Whiteboard /> {/* ✅ Add Whiteboard Component Here */}
          
          {[...participants.keys()].map((participantId) => (
            <ParticipantView
              participantId={participantId}
              key={participantId}
            />
          ))}
        </div>

      ) : joined && joined == "JOINING" ? (
        <p>Joining the meeting...</p>
      ) : (
        <button onClick={joinMeeting}>Join</button>
      )}
       <button className="outline_btn" onClick={() => {
        // console.log("🔍 Auth Token:", props.meetingId);

    axios.post(
      `http://localhost:5017/api/Meeting/endMeeting?MeetingId=${props.meetingId}`
, 
      {},
      {
        headers: {
          Authorization: `Bearer ${props.authToken}`,
          Accept: "application/json",
          "Content-Type": "application/json",
        }
        
      }
    
          ).then(() => {
            leave();
            // props.refetchMeeting()
          })
          .catch((error) => {
            console.error("❌ Error Ending Meeting:", error.response?.data || error.message);
          });
        }}>
       <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            End meeting
          </div>
        </button>
    </div>
  );
}


// shared meeting controllers 
function Controls() {
  const {
    leave,
    toggleMic,
    toggleWebcam,
    enableScreenShare,
    disableScreenShare,
  } = useMeeting();

  return (
    <div>
      <button onClick={() => leave()}>Leave</button>
      <button onClick={() => toggleMic()}>toggleMic</button>
      <button onClick={() => toggleWebcam()}>toggleWebcam</button>
      <button onClick={() => enableScreenShare()}>enableScreenShare</button>
      <button onClick={() => disableScreenShare()}>disableScreenShare</button>
      
    </div>
  );
}
export default MeetingView;