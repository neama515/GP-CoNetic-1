import React, { useContext, useState } from "react";
import { useMeeting, useWhiteboard } from "@videosdk.live/react-sdk";
import ParticipantView from "./ParticipantView";
import axios from "axios";
import style from "../../CSS/Meeting/Meeting.module.scss";
import Whiteboard from '../Whiteboard/Whiteboard';
import { FaMicrophone, FaVideo, FaDesktop, FaPhoneAlt, FaMicrophoneSlash, FaVideoSlash, FaChalkboard } from 'react-icons/fa'; // Added FaChalkboard
import { Tooltip } from 'react-tooltip';
import { usercontext } from "../UserContext/UserContext";




function MeetingView(props) {
  const { user } = useContext(usercontext);
  const [joined, setJoined] = useState(null);
  const [isWhiteboardActive, setIsWhiteboardActive] = useState(false); // New state for whiteboard
  const { join, participants } = useMeeting({
    onMeetingJoined: () => {
      setJoined("JOINED");
    },
    onMeetingLeft: () => {
      props.onMeetingLeave();
    },
  });
  const { startWhiteboard, stopWhiteboard, whiteboardUrl } = useWhiteboard(); // Whiteboard hook

  const joinMeeting = () => {
    setJoined("JOINING");
    join();
  };

  const onCopyMeetingLink = () => {
    navigator.clipboard.writeText(
      "http://localhost:5173/meeting?meetingId=" + props.meetingId
    ).then(() => {
      alert("Meeting link copied to clipboard!");
    }).catch((err) => {
      console.error("Failed to copy meeting link: ", err);
    });
  };

  return (
    <div className={style.container}>
      <div className={style.topButtonContainer}>
        {!joined && (
          <button className={style.joinButton} onClick={joinMeeting}>Join</button>
        )}
        <button className={style.copyButton} onClick={onCopyMeetingLink}>
          Copy Meeting Link
        </button>
        <button className={style.endButton} onClick={() => {
          const userToken = localStorage.getItem("token");
          axios.post(
            `http://localhost:5017/api/Meeting/endMeeting?MeetingId=${props.meetingId}`,
            {},
            {
              headers: {
                Authorization: `Bearer ${userToken}`,
                Accept: "application/json",
                "Content-Type": "application/json",
              },
            }
          ).then(() => {
            props.onMeetingLeave();
          }).catch((error) => {
            console.error("❌ Error Ending Meeting:", error.response?.data || error.message);
          });
        }}>
          End meeting
        </button>
      </div>

      <h3 className="text-sm font-semibold mb-5">Meeting Id: {props.meetingId}</h3>
      {joined && joined === "JOINED" ? (
        <div className={style.meetingContainer}>
          <Whiteboard isWhiteboardActive={isWhiteboardActive} whiteboardUrl={whiteboardUrl} />
          {[...participants.keys()].map((participantId) => (
            <ParticipantView
              participantId={participantId}
              key={participantId}
            />
          ))}
        </div>
      ) : joined && joined === "JOINING" ? (
        <div className={`${style.loading_Container}`}>
          <div className={style.spinner2}></div>
          <h3 className={style.loadingText}>Joining the meeting...</h3>
        </div>
      ) : null}

      {joined && joined === "JOINED" && (
        <div className={style.bottomControls}>
          <Controls
            isWhiteboardActive={isWhiteboardActive}
            setIsWhiteboardActive={setIsWhiteboardActive}
            startWhiteboard={startWhiteboard}
            stopWhiteboard={stopWhiteboard}
          />
        </div>
      )}
    </div>
  );
}

function Controls({ isWhiteboardActive, setIsWhiteboardActive, startWhiteboard, stopWhiteboard }) {
  const {
    leave,
    toggleMic,
    toggleWebcam,
    enableScreenShare,
    disableScreenShare,
  } = useMeeting();

  const [isMicOn, setIsMicOn] = useState(true);
  const [isWebcamOn, setIsWebcamOn] = useState(true);
  const [isScreenShared, setIsScreenShared] = useState(false);

  const handleToggleMic = () => {
    toggleMic();
    setIsMicOn(!isMicOn);
  };

  const handleToggleWebcam = () => {
    toggleWebcam();
    setIsWebcamOn(!isWebcamOn);
  };

  const handleScreenShare = () => {
    if (isScreenShared) {
      disableScreenShare();
    } else {
      enableScreenShare();
    }
    setIsScreenShared(!isScreenShared);
  };

  const handleToggleWhiteboard = () => {
    if (isWhiteboardActive) {
      stopWhiteboard();
    } else {
      startWhiteboard();
    }
    setIsWhiteboardActive(!isWhiteboardActive);
  };

  return (
    <div className={style.controls}>
      {/* Leave Button */}
      <button
        onClick={() => leave()}
        className={style.controlButton}
        data-tooltip-id="leave-tooltip"
        data-tooltip-content="Leave Meeting"
      >
        <FaPhoneAlt className={style.icon} />
        {/* <FontAwesomeIcon icon="fa-solid fa-phone-hangup" className={style.icon} /> */}

      </button>
      <Tooltip id="leave-tooltip" />

      {/* Mic Button */}
      <button
        onClick={handleToggleMic}
        className={style.controlButton}
        data-tooltip-id="mic-tooltip"
        data-tooltip-content={isMicOn ? "Turn off Mic" : "Turn on Mic"}
      >
        {isMicOn ? <FaMicrophone className={style.icon} /> : <FaMicrophoneSlash className={style.icon} />}
      </button>
      <Tooltip id="mic-tooltip" />

      {/* Webcam Button */}
      <button
        onClick={handleToggleWebcam}
        className={style.controlButton}
        data-tooltip-id="webcam-tooltip"
        data-tooltip-content={isWebcamOn ? "Turn off Camera" : "Turn on Camera"}
      >
        {isWebcamOn ? <FaVideo className={style.icon} /> : <FaVideoSlash className={style.icon} />}
      </button>
      <Tooltip id="webcam-tooltip" />

      {/* Screen Share Button */}
      <button
        onClick={handleScreenShare}
        className={style.controlButton}
        data-tooltip-id="screen-share-tooltip"
        data-tooltip-content={isScreenShared ? "Stop Screen Share" : "Start Screen Share"}
      >
        <FaDesktop className={style.icon} />
      </button>
      <Tooltip id="screen-share-tooltip" />

      {/* Whiteboard Button */}
      <button
        onClick={handleToggleWhiteboard}
        className={style.controlButton}
        data-tooltip-id="whiteboard-tooltip"
        data-tooltip-content={isWhiteboardActive ? "Stop Whiteboard" : "Start Whiteboard"}
      >
        <FaChalkboard className={style.icon} />
      </button>
      <Tooltip id="whiteboard-tooltip" />
    </div>
  );
}


export default MeetingView;


