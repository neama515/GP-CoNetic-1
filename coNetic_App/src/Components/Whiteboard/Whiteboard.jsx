import React from "react";
import { useWhiteboard } from "@videosdk.live/react-sdk";

function WhiteboardComponent() {
  const { startWhiteboard, stopWhiteboard, whiteboardUrl } = useWhiteboard();

  return (
    <div>
      {!whiteboardUrl ? (
        <button onClick={() => startWhiteboard && startWhiteboard()}>
          Start Whiteboard
        </button>
      ) : (
        <>
          <button onClick={() => stopWhiteboard && stopWhiteboard()}>
            Stop Whiteboard
          </button>
          <iframe src={whiteboardUrl} width="800" height="600"></iframe>
        </>
      )}
    </div>
  );
}

export default WhiteboardComponent;
