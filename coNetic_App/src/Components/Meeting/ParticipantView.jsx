import React, { useRef, useMemo, useEffect } from "react";
import {
  MeetingProvider,
  MeetingConsumer,
  useMeeting,
  useParticipant,
} from "@videosdk.live/react-sdk";
import ReactPlayer from "react-player";
import axios from "axios";
import Cookies from "js-cookie";

const ParticipantView = (props) => {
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
  console.log(props.participantId);
  const { meetingId, localParticipant } = useMeeting();

  console.log(participant);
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
    <div>
      <p>
        Participant: {displayName} | Webcam: {webcamOn ? "ON" : "OFF"} | Mic:{" "}
        {micOn ? "ON" : "OFF"}
      </p>
      <audio ref={micRef} autoPlay playsInline muted={isLocal} />
{
  // webcam stream
}
      {webcamOn && (
        <>
          <h1>Webcam</h1>
          <ReactPlayer
            //
            playsinline // very very imp prop
            pip={false}
            light={false}
            controls={false}
            muted={micOn}
            playing={true}
            //
            url={videoStream}
                        // set the height and the width for the rendered stream

            height={"300px"}
            width={"300px"}
            onError={(err) => {
              console.log(err, "participant video error");
            }}
          />
        </>
      )}
{
  // share screen stream
}
      {screenShareOn && (
        <>
          <h1>Shared Screen</h1>
          <ReactPlayer
            //
            playsinline // very very imp prop
            pip={false}
            light={false}
            controls={false}
            muted={true}
            playing={true}
            //
            url={shareStream}
            // set the height and the width for the rendered stream
            height={"300px"}
            width={"300px"}
            onError={(err) => {
              console.log(err, "participant video error");
            }}
          />
        </>
      )}
      
      {
        // host controllers appeared only for the meeting host
      }
      {props.userId === props.hostId && props.hostEmail !== displayName && (
        <>
          <button onClick={onKickUser}>Kick {displayName}</button>
          <button onClick={disableMic}>Mute {displayName}</button>
          <button onClick={disableWebcam}>
            disable {displayName}'s Webcam
          </button>
        </>
      )}
    </div>
  );
};

export default ParticipantView;