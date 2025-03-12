import React, { useRef, useMemo, useEffect, useContext, useState } from "react";
import { useMeeting, useParticipant } from "@videosdk.live/react-sdk";
import ReactPlayer from "react-player";
import { FaMicrophone, FaVideo, FaUserTimes, FaMicrophoneSlash, FaVideoSlash } from 'react-icons/fa';
import { Tooltip } from 'react-tooltip';
import style from "../../CSS/Meeting/Meeting.module.scss";
import { usercontext } from "../UserContext/UserContext";

const ParticipantView = (props) => {
  const { user } = useContext(usercontext);
  const micRef = useRef(null);
  const playerRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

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
  } = useParticipant(props.participantId);

  useEffect(() => {
    console.log(`Participant ${props.participantId}: webcamOn=${webcamOn}, screenShareOn=${screenShareOn}`);
  }, [webcamOn, screenShareOn, props.participantId]);

  const participantName = useMemo(() => {
    if (!displayName || displayName.toLowerCase() === "guest") {
      return isLocal && user?.fullName ? user.fullName : "Guest";
    }
    if (isLocal && user?.fullName) {
      return user.fullName;
    }
    return displayName;
  }, [displayName, user?.fullName, isLocal]);

  const { meetingId, localParticipant } = useMeeting();

  const onKickUser = async () => {
    alert(`${props.userId} has been kicked`);
    remove();
  };

  const handleFullscreen = () => {
    if (playerRef.current) {
      const player = playerRef.current.getInternalPlayer();
      if (player && player.requestFullscreen) {
        player.requestFullscreen();
        setIsFullscreen(true);
      }
    }
  };

  // تعديل الـ videoStream عشان يدعم الـ Screen Share بشكل مستقل
  const videoStream = useMemo(() => {
    if (screenShareOn && screenShareStream) {
      const mediaStream = new MediaStream();
      mediaStream.addTrack(screenShareStream.track);
      return mediaStream; // إذا الشاشة متشاركة، يظهر الـ Screen Share حتى لو الكاميرا مقفولة
    } else if (webcamOn && webcamStream) {
      const mediaStream = new MediaStream();
      mediaStream.addTrack(webcamStream.track);
      return mediaStream; // لو الشاشة مش متشاركة و الكاميرا مفتوحة، يظهر الكاميرا
    }
    return null; // لو كل حاجة مقفولة، مايظهرش حاجة
  }, [webcamStream, webcamOn, screenShareStream, screenShareOn]);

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
    <div className={`${style.yellowBox} shadow-md`}>
      {(screenShareOn || webcamOn) && videoStream && (
        <div
          className={style.participantVideo}
          onClick={handleFullscreen}
          style={{ cursor: 'pointer' }}
        >
          <ReactPlayer
            ref={playerRef}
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
      <div className="flex gap-2 mb-2 items-center">
        <p className={style.participantNameBelow}>
          {participantName} {screenShareOn ? "(Screen Sharing)" : ""}
        </p>

        {props.userId === props.hostId && props.hostEmail !== participantName && (
          <div className={style.participantControls}>
            <>
              <button 
                onClick={onKickUser} 
                className={style.controlButtonTransparent}
                data-tooltip-id={`kick-tooltip-${props.participantId}`} 
                data-tooltip-content="Kick User"
              >
                <FaUserTimes className={style.iconTransparent} />
              </button>
              <Tooltip id={`kick-tooltip-${props.participantId}`} place="top" />

              <button 
                onClick={() => {
                  participant.disableMic();
                  console.log("Mic disabled, new state:", !micOn);
                }} 
                className={style.controlButtonTransparent}
                data-tooltip-id={`mute-tooltip-${props.participantId}`}
                data-tooltip-content={micOn ? "Mute User" : "Unmute User"}
              >
                {micOn ? <FaMicrophone className={style.iconTransparent} /> : <FaMicrophoneSlash className={style.iconTransparent} />}
              </button>
              <Tooltip id={`mute-tooltip-${props.participantId}`} place="top" key={`mute-tooltip-${props.participantId}-${micOn}`} />

              <button 
                onClick={() => {
                  participant.disableWebcam();
                  console.log("Webcam disabled, new state:", !webcamOn);
                }} 
                className={style.controlButtonTransparent}
                data-tooltip-id={`webcam-tooltip-${props.participantId}`} 
                data-tooltip-content={webcamOn ? "Disable Webcam" : "Enable Webcam"}
              >
                {webcamOn ? <FaVideo className={style.iconTransparent} /> : <FaVideoSlash className={style.iconTransparent} />}
              </button>
              <Tooltip id={`webcam-tooltip-${props.participantId}`} place="top" key={`webcam-tooltip-${props.participantId}-${webcamOn}`} />
            </>
          </div>
        )}
      </div>
    </div>
  );
};

export default ParticipantView;