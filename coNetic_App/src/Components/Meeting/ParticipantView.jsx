import React, { useRef, useMemo, useEffect, useContext } from "react";
import { useMeeting, useParticipant } from "@videosdk.live/react-sdk";

import ReactPlayer from "react-player";
import { FaMicrophone, FaVideo, FaUserSlash, FaMicrophoneSlash, FaVideoSlash } from 'react-icons/fa';
import { Tooltip } from 'react-tooltip';
import style from "../../CSS/Meeting/Meeting.module.scss";
import { usercontext } from "../UserContext/UserContext";

const ParticipantView = (props) => {
  const { user } = useContext(usercontext); // ✅ Get user data from context
  const micRef = useRef(null);

  const {
    webcamStream,
    micStream,
    webcamOn,
    micOn,
    isLocal,
    displayName,
    screenShareOn,
    screenShareStream,
    participant,
    remove,
    disableMic,
    disableWebcam,
  } = useParticipant(props.participantId);


const participantName = useMemo(() => {
  //  If there is no `displayName` or it's "Guest", check if it's the local user
  if (!displayName || displayName.toLowerCase() === "guest") {
    return isLocal && user?.fullName ? user.fullName : "Guest";
  }

  //  If this is the local participant, use the logged-in user's name
  if (isLocal && user?.fullName) {
    return user.fullName;
  }


  return displayName;
}, [displayName, user?.fullName, isLocal]);


// console.log("Final Participant Name:", participantName, "| Display Name:", displayName, "| Logged-in User:", user?.fullName);

  const { meetingId, localParticipant } = useMeeting();

  const onKickUser = async () => {
    alert(`${props.userId} has been kicked`);
    remove();
  };

  const videoStream = useMemo(() => {
    if (webcamOn && webcamStream) {
      const mediaStream = new MediaStream();
      mediaStream.addTrack(webcamStream.track);
      return mediaStream;
    }
  }, [webcamStream, webcamOn]);

  const shareStream = useMemo(() => {
    if (screenShareOn && screenShareStream) {
      const mediaStream = new MediaStream();
      mediaStream.addTrack(screenShareStream.track);
      return mediaStream;
    }
  }, [screenShareStream, screenShareOn]);

  useEffect(() => {
    if (micRef.current) {
      if (micOn && micStream) {
        const mediaStream = new MediaStream();
        mediaStream.addTrack(micStream.track);

        micRef.current.srcObject = mediaStream;
        micRef.current
          .play()
          .catch((error) =>
            console.error("videoElem.current.play() failed", error)
          );
      } else {
        micRef.current.srcObject = null;
      }
    }
  }, [micStream, micOn]);
  

  return (
    <div className={style.participantContainer}>
      <div className={style.participantHeader}>
        {/* ✅ Use the actual user name */}
        <p className={style.participantName}>{participantName}</p> 

        <div className={style.participantControls}>
          {props.userId === props.hostId && props.hostEmail !== participantName && (
            <>
              <button 
                onClick={onKickUser} 
                className={style.controlButtonTransparent}
                data-tooltip-id="kick-tooltip"
                data-tooltip-content="Kick User"
              >
                <FaUserSlash className={style.iconTransparent} />
              </button>
              <Tooltip id="kick-tooltip" />

              <button 
                onClick={disableMic} 
                className={style.controlButtonTransparent}
                data-tooltip-id="mute-tooltip"
                data-tooltip-content={micOn ? "Mute User" : "Unmute User"}
              >
                {micOn ? <FaMicrophone className={style.iconTransparent} /> : <FaMicrophoneSlash className={style.iconTransparent} />}
              </button>
              <Tooltip id="mute-tooltip" />

              <button 
                onClick={disableWebcam} 
                className={style.controlButtonTransparent}
                data-tooltip-id="webcam-tooltip"
                data-tooltip-content={webcamOn ? "Disable Webcam" : "Enable Webcam"}
              >
                {webcamOn ? <FaVideo className={style.iconTransparent} /> : <FaVideoSlash className={style.iconTransparent} />}
              </button>
              <Tooltip id="webcam-tooltip" />
            </>
          )}
        </div>
      </div>

      <div className={style.videoContainer}>
        {webcamOn && (
          <div className={style.videoWrapper}>
            <ReactPlayer
              playsinline
              pip={false}
              light={false}
              controls={false}
              muted={micOn}
              playing={true}
              url={videoStream}
              height={"100%"}
              width={"100%"}
              onError={(err) => {
                console.log(err, "participant video error");
              }}
            />
          </div>
        )}

        {screenShareOn && (
          <div className={style.videoWrapper}>
            <ReactPlayer
              playsinline
              pip={false}
              light={false}
              controls={false}
              muted={true}
              playing={true}
              url={shareStream}
              height={"100%"}
              width={"100%"}
              onError={(err) => {
                console.log(err, "participant video error");
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default ParticipantView;
