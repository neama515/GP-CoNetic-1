import React, { useRef, useMemo, useEffect, useState } from "react";
import { useParticipant } from "@videosdk.live/react-sdk";
import ReactPlayer from "react-player";
import style from "../../CSS/Meeting/Meeting.module.scss";
import { FaMicrophone, FaMicrophoneSlash, FaVideo, FaVideoSlash, FaUserTimes, FaExpand, FaCompress } from 'react-icons/fa';
import { Tooltip } from 'react-tooltip';


const ParticipantView = (props) => {
  const micRef = useRef(null);
  const audioContextRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);


  const {
    webcamStream,
    micStream,
    webcamOn,
    micOn,
    screenShareOn,
    screenShareStream,
    displayName,
    isLocal,
  } = useParticipant(props.participantId);

 
  const videoStream = useMemo(() => {
    if (screenShareOn && screenShareStream) {
      const mediaStream = new MediaStream();
      mediaStream.addTrack(screenShareStream.track);
      return mediaStream;
    } else if (webcamOn && webcamStream) {
      const mediaStream = new MediaStream();
      mediaStream.addTrack(webcamStream.track);
      return mediaStream;
    }
    return null;
  }, [webcamStream, webcamOn, screenShareStream, screenShareOn]);

  useEffect(() => {
    audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
    
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  useEffect(() => {
    if (micRef.current && micOn && micStream) {
      try {
        const mediaStream = new MediaStream();
        mediaStream.addTrack(micStream.track);
        
        const source = audioContextRef.current.createMediaStreamSource(mediaStream);
        source.connect(audioContextRef.current.destination);
        
        micRef.current.srcObject = mediaStream;
        micRef.current.play().catch(error => 
          console.error("Failed to play audio:", error)
        );
      } catch (error) {
        console.error("Error setting up audio:", error);
      }
    } else if (micRef.current) {
      micRef.current.srcObject = null;
    }
  }, [micStream, micOn]);

  const participantName = displayName || "Guest";


  const handleKickUser = () => {
    if (props.userId === props.hostId && props.hostEmail !== participantName) {
      alert(`${participantName} has been kicked`);
    }
  };


  const toggleFullscreen = () => {
    setIsFullscreen((prev) => !prev);
  };

  if (!webcamOn && !screenShareOn) {
    return null;
  }

  return (
    <div className={`${style.yellowBox} ${isFullscreen ? style.fullscreen : ''} shadow-md`}>
      {videoStream ? (
        <div className={style.participantVideo}>
          <ReactPlayer
            playsinline
            pip={false}
            light={false}
            controls={false}
            muted={true}
            playing={true}
            url={videoStream}
            height={isFullscreen ? '90vh' : '100%'}
            width={isFullscreen ? '90vw' : '100%'}
            style={{ borderRadius: isFullscreen ? '0' : '5px' }}
            onError={(err) => console.log(`Video error -`, err)}
          />
        </div>
      ) : (
        <div className={`${style.participantVideo} flex justify-center items-center`}>
          <p className={style.participantName}>No Video</p>
        </div>
      )}
      
      <div className="flex gap-2 mb-2 items-center">
        <p className={style.participantNameBelow}>
          {participantName} {screenShareOn ? "(Screen Sharing)" : ""}
        </p>
        <div className={style.participantControls}>
          <span
            className={`${style.controlButtonTransparent} ${style.noInteraction}`}
            data-tooltip-id={`mic-tooltip-${props.participantId}`}
            data-tooltip-content={micOn ? "Mic On" : "Mic Off"}
          >
            {micOn ? <FaMicrophone className={style.iconTransparent} /> : <FaMicrophoneSlash className={style.iconTransparent} />}
          </span>
          <Tooltip id={`mic-tooltip-${props.participantId}`} />
          
          <span
            className={`${style.controlButtonTransparent} ${style.noInteraction}`}
            data-tooltip-id={`webcam-tooltip-${props.participantId}`}
            data-tooltip-content={webcamOn ? "Camera On" : "Camera Off"}
          >
            {webcamOn ? <FaVideo className={style.iconTransparent} /> : <FaVideoSlash className={style.iconTransparent} />}
          </span>
          <Tooltip id={`webcam-tooltip-${props.participantId}`} />
          
          {props.userId === props.hostId && props.hostEmail !== participantName && (
            <FaUserTimes
              className={style.iconTransparent}
              style={{ cursor: "pointer" }}
              onClick={handleKickUser}
              data-tooltip-id={`kick-tooltip-${props.participantId}`}
              data-tooltip-content="Kick User"
            />
          )}
          <Tooltip id={`kick-tooltip-${props.participantId}`} />
          
          {(webcamOn || screenShareOn) && (
            <button
              className={`${style.controlButtonTransparent} ${style.fullscreenButton}`}
              onClick={toggleFullscreen}
              data-tooltip-id={`fullscreen-tooltip-${props.participantId}`}
              data-tooltip-content={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
            >
              {isFullscreen ? <FaCompress className={style.iconTransparent} /> : <FaExpand className={style.iconTransparent} />}
            </button>
          )}
          <Tooltip id={`fullscreen-tooltip-${props.participantId}`} />
        </div>
      </div>
      
      <audio 
        ref={micRef} 
        autoPlay 
        playsInline 
        muted={isLocal}
        onCanPlay={() => {
          if (micRef.current && !isLocal) {
            micRef.current.volume = 1.0;
          }
        }}
      />
    </div>
  );
};

export default ParticipantView;

