import React, { useContext, useState } from "react";
import { useMeeting, useWhiteboard } from "@videosdk.live/react-sdk";
import ParticipantView from "./ParticipantView";
import axios from "axios";
import style from "../../CSS/Meeting/Meeting.module.scss";
import Whiteboard from '../Whiteboard/Whiteboard';
import { FaMicrophone, FaVideo, FaDesktop, FaPhoneAlt, FaMicrophoneSlash, FaVideoSlash, FaChalkboard, FaUserTimes } from 'react-icons/fa';
import { Tooltip } from 'react-tooltip';
import { usercontext } from "../UserContext/UserContext";

function MeetingView(props) {
  const { user } = useContext(usercontext);
  const [joined, setJoined] = useState(null);
  const [isWhiteboardActive, setIsWhiteboardActive] = useState(false);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isWebcamOn, setIsWebcamOn] = useState(true);

  const { join, participants, toggleMic, toggleWebcam } = useMeeting({
    onMeetingJoined: () => {
      setJoined("JOINED");
    },
    onMeetingLeft: () => {
      props.onMeetingLeave();
    },
  });
  const { startWhiteboard, stopWhiteboard, whiteboardUrl } = useWhiteboard();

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
      <h3 className={style.meetingId}>Meeting Id: {props.meetingId}</h3>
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

      {joined && joined === "JOINED" ? (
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
                      {micOn ? (
                        <button
                          className={style.controlButtonTransparent}
                          onClick={() => {
                            toggleMic();
                            setIsMicOn(!isMicOn);
                          }}
                          data-tooltip-id={`mic-tooltip-${participantId}`}
                          data-tooltip-content={isMicOn ? "Turn off Mic" : "Turn on Mic"}
                        >
                          <FaMicrophone className={style.iconTransparent} />
                        </button>
                      ) : (
                        <button
                          className={style.controlButtonTransparent}
                          onClick={() => {
                            toggleMic();
                            setIsMicOn(!isMicOn);
                          }}
                          data-tooltip-id={`mic-tooltip-${participantId}`}
                          data-tooltip-content={isMicOn ? "Turn off Mic" : "Turn on Mic"}
                        >
                          <FaMicrophoneSlash className={style.iconTransparent} />
                        </button>
                      )}
                      <Tooltip id={`mic-tooltip-${participantId}`} />

                      {webcamOn ? (
                        <button
                          className={style.controlButtonTransparent}
                          onClick={() => {
                            toggleWebcam();
                            setIsWebcamOn(!isWebcamOn);
                          }}
                          data-tooltip-id={`cam-tooltip-${participantId}`}
                          data-tooltip-content={isWebcamOn ? "Turn off Camera" : "Turn on Camera"}
                        >
                          <FaVideo className={style.iconTransparent} />
                        </button>
                      ) : (
                        <button
                          className={style.controlButtonTransparent}
                          onClick={() => {
                            toggleWebcam();
                            setIsWebcamOn(!isWebcamOn);
                          }}
                          data-tooltip-id={`cam-tooltip-${participantId}`}
                          data-tooltip-content={isWebcamOn ? "Turn off Camera" : "Turn on Camera"}
                        >
                          <FaVideoSlash className={style.iconTransparent} />
                        </button>
                      )}
                      <Tooltip id={`cam-tooltip-${participantId}`} />

                      {props.userId === props.hostId && props.hostEmail !== displayName && (
                        <FaUserTimes
                          className={style.iconTransparent}
                          style={{ cursor: "pointer" }}
                          onClick={() => participant.remove()}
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

          <Whiteboard isWhiteboardActive={isWhiteboardActive} whiteboardUrl={whiteboardUrl} />
          <div className={style.participantsWrapper}>
            {[...participants.keys()].map((participantId) => {
              const participant = participants.get(participantId);
              const webcamOn = participant?.webcamOn || false;
              const screenShareOn = participant?.screenShareOn || false;

              if (screenShareOn || webcamOn) {
                return (
                  <ParticipantView
                    participantId={participantId}
                    key={participantId}
                    hostId={props.hostId}
                    hostEmail={props.hostEmail}
                    userId={props.userId}
                  />
                );
              }
              return null;
            })}
          </div>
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
            isMicOn={isMicOn}
            setIsMicOn={setIsMicOn}
            isWebcamOn={isWebcamOn}
            setIsWebcamOn={setIsWebcamOn}
          />
        </div>
      )}
    </div>
  );
}

function Controls({ 
  isWhiteboardActive, 
  setIsWhiteboardActive, 
  startWhiteboard, 
  stopWhiteboard,
  isMicOn,
  setIsMicOn,
  isWebcamOn,
  setIsWebcamOn 
}) {
  const {
    leave,
    toggleMic,
    toggleWebcam,
    enableScreenShare,
    disableScreenShare,
  } = useMeeting();

  const [isScreenShared, setIsScreenShared] = useState(false);

  const handleToggleMic = () => {
    toggleMic();
    setIsMicOn(!isMicOn);
  };

  const handleToggleWebcam = () => {
    toggleWebcam();
    setIsWebcamOn(!isWebcamOn);
  };

  const handleScreenShare = async () => {
    try {
      if (isScreenShared) {
        await disableScreenShare();
        console.log("Screen share stopped.");
      } else {
        await enableScreenShare();
        console.log("Screen share started.");
      }
      setIsScreenShared(!isScreenShared);
      console.log("Screen share toggled successfully. Status:", !isScreenShared);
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

  return (
    <div className={style.controls}>
      <button
        onClick={() => leave()}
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
        {isMicOn ? <FaMicrophone className={style.icon} /> : <FaMicrophoneSlash className={style.icon} />}
      </button>
      <Tooltip id="mic-tooltip" />

      <button
        onClick={handleToggleWebcam}
        className={style.controlButton}
        data-tooltip-id="webcam-tooltip"
        data-tooltip-content={isWebcamOn ? "Turn off Camera" : "Turn on Camera"}
      >
        {isWebcamOn ? <FaVideo className={style.icon} /> : <FaVideoSlash className={style.icon} />}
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
  );
}

export default MeetingView;


