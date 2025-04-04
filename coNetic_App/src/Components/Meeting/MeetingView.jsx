import React, { useState } from "react";
import { useMeeting, useWhiteboard } from "@videosdk.live/react-sdk";
import ParticipantView from "./ParticipantView";
import Whiteboard from '../Whiteboard/Whiteboard';
import style from "../../CSS/Meeting/Meeting.module.scss";
import { 
  FaMicrophone, 
  FaVideo, 
  FaPhoneAlt, 
  FaMicrophoneSlash, 
  FaVideoSlash, 
  FaDesktop, 
  FaChalkboard, 
  FaUserTimes 
} from 'react-icons/fa';
import { Tooltip } from 'react-tooltip';
import axios from "axios";

function MeetingView(props) {
  const [joined, setJoined] = useState(null);
  const [isMicOn, setIsMicOn] = useState(false);
  const [isWebcamOn, setIsWebcamOn] = useState(false);
  const [isScreenShared, setIsScreenShared] = useState(false);
  const [isWhiteboardActive, setIsWhiteboardActive] = useState(false);

  const { 
    join, 
    participants, 
    toggleMic, 
    toggleWebcam, 
    leave, 
    enableScreenShare, 
    disableScreenShare 
  } = useMeeting({
    onMeetingJoined: () => setJoined("JOINED"),
    onMeetingLeft: () => props.onMeetingLeave(),
  });

  const { startWhiteboard, stopWhiteboard, whiteboardUrl } = useWhiteboard();

  const joinMeeting = () => {
    setJoined("JOINING");
    join();
  };

  const handleToggleMic = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop());
      
      setIsMicOn(!isMicOn);
      toggleMic();
    } catch (error) {
      console.error("Microphone permission denied:", error);
      alert("Please allow microphone access to use this feature");
    }
  };

  const handleToggleWebcam = async () => {
    try {
      setIsWebcamOn(!isWebcamOn);
      toggleWebcam();
    } catch (error) {
      console.error("Error toggling webcam:", error);
      setIsWebcamOn(prev => !prev);
    }
  };

  const handleScreenShare = async () => {
    try {
      if (isScreenShared) {
        await disableScreenShare();
      } else {
        await enableScreenShare();
      }
      setIsScreenShared(!isScreenShared);
    } catch (error) {
      console.error("Error toggling screen share:", error);
    }
  };

  const handleToggleWhiteboard = () => {
    if (isWhiteboardActive) {
      stopWhiteboard();
    } else {
      startWhiteboard();
    }
    setIsWhiteboardActive(!isWhiteboardActive);
  };

  const handleEndMeeting = () => {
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
    )
      .then(() => {
        props.onMeetingLeave();
      })
      .catch((error) => {
        console.error("Error Ending Meeting:", error.response?.data || error.message);
      });
  };

  const handleKickUser = (participant) => {
    participant.remove();
    alert(`${participant.displayName || "Guest"} has been kicked`);
  };

  return (
    <div className={style.container}>
      <h3 className={style.meetingId}>Meeting Id: {props.meetingId}</h3>
      
      <div className={style.topButtonContainer}>
        {!joined && (
          <button className={style.joinButton} onClick={joinMeeting}>
            Join
          </button>
        )}
        <button className={style.copyButton} onClick={props.onCopyMeetingLink}>
          Copy Meeting Link
        </button>
        <button className={style.endButton} onClick={handleEndMeeting}>
          End Meeting
        </button>
      </div>

      {joined === "JOINING" ? (
        <div className={style.loading_Container}>
          <div className={style.spinner2}></div>
          <h3 className={style.loadingText}>Joining the meeting...</h3>
        </div>
      ) : joined === "JOINED" ? (
        <div className={style.meetingContainer}>
          <div className={style.participantsList}>
            {[...participants.keys()].map((participantId) => {
              const participant = participants.get(participantId);
              const displayName = participant?.displayName || "Guest";
              const micOn = participant?.micOn || false;
              const webcamOn = participant?.webcamOn || false;
              
              return (
                <div key={participantId} className={style.participantContainer}>
                  <div className={style.participantHeader}>
                    <p className={style.participantName}>{displayName}</p>
                    <div className={style.participantControls}>
                      <span
                        className={`${style.controlButtonTransparent} ${style.noInteraction}`}
                        data-tooltip-id={`mic-tooltip-${participantId}`}
                        data-tooltip-content={micOn ? "Mic On" : "Mic Off"}
                      >
                        {micOn ? (
                          <FaMicrophone className={style.iconTransparent} />
                        ) : (
                          <FaMicrophoneSlash className={style.iconTransparent} />
                        )}
                      </span>
                      <Tooltip id={`mic-tooltip-${participantId}`} />
                      
                      <span
                        className={`${style.controlButtonTransparent} ${style.noInteraction}`}
                        data-tooltip-id={`cam-tooltip-${participantId}`}
                        data-tooltip-content={webcamOn ? "Camera On" : "Camera Off"}
                      >
                        {webcamOn ? (
                          <FaVideo className={style.iconTransparent} />
                        ) : (
                          <FaVideoSlash className={style.iconTransparent} />
                        )}
                      </span>
                      <Tooltip id={`cam-tooltip-${participantId}`} />
                      
                      {props.userId === props.hostId && props.hostEmail !== displayName && (
                        <FaUserTimes
                          className={style.iconTransparent}
                          style={{ cursor: "pointer" }}
                          onClick={() => handleKickUser(participant)}
                          data-tooltip-id={`kick-tooltip-${participantId}`}
                          data-tooltip-content="Kick User"
                        />
                      )}
                      <Tooltip id={`kick-tooltip-${participantId}`} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          
          <Whiteboard 
            isWhiteboardActive={isWhiteboardActive} 
            whiteboardUrl={whiteboardUrl} 
          />
          
          <div className={style.participantsWrapper}>
            {[...participants.keys()].map((participantId) => (
              <ParticipantView
                key={participantId}
                participantId={participantId}
                hostId={props.hostId}
                hostEmail={props.hostEmail}
                userId={props.userId}
              />
            ))}
          </div>
          
          <div className={style.bottomControls}>
            <div className={style.controls}>
              <button
                onClick={leave}
                className={style.controlButton}
                data-tooltip-id="leave-tooltip"
                data-tooltip-content="Leave Meeting"
              >
                <FaPhoneAlt className={style.icon} />
              </button>
              <Tooltip id="leave-tooltip" />
              
              <button
                onClick={handleToggleMic}
                className={style.controlButton}
                data-tooltip-id="mic-tooltip"
                data-tooltip-content={isMicOn ? "Turn off Mic" : "Turn on Mic"}
              >
                {isMicOn ? (
                  <FaMicrophone className={style.icon} />
                ) : (
                  <FaMicrophoneSlash className={style.icon} />
                )}
              </button>
              <Tooltip id="mic-tooltip" />
              
              <button
                onClick={handleToggleWebcam}
                className={style.controlButton}
                data-tooltip-id="webcam-tooltip"
                data-tooltip-content={isWebcamOn ? "Turn off Camera" : "Turn on Camera"}
              >
                {isWebcamOn ? (
                  <FaVideo className={style.icon} />
                ) : (
                  <FaVideoSlash className={style.icon} />
                )}
              </button>
              <Tooltip id="webcam-tooltip" />
              
              <button
                onClick={handleScreenShare}
                className={style.controlButton}
                data-tooltip-id="screen-share-tooltip"
                data-tooltip-content={isScreenShared ? "Stop Screen Share" : "Start Screen Share"}
              >
                <FaDesktop className={style.icon} />
              </button>
              <Tooltip id="screen-share-tooltip" />
              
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
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default MeetingView;