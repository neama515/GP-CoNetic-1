import React from "react";
import { useWhiteboard } from "@videosdk.live/react-sdk";

function WhiteboardComponent() {
  const { startWhiteboard, stopWhiteboard, whiteboardUrl } = useWhiteboard();

  return (
    <div className="flex justify-center items-center w-full">
      {!whiteboardUrl ? (
        <button className="text-sm font-semibold " onClick={() => startWhiteboard && startWhiteboard()}>
        Start Whiteboard
      </button>
      ) : (
        <>
          <button className="ms-[50%] -translate-x-[50%] text-sm font-semibold" onClick={() => stopWhiteboard && stopWhiteboard()}>
            Stop Whiteboard
          </button>
          <iframe src={whiteboardUrl} width="800" height="600"></iframe>
        </>
      )}
    </div>
  );
}

export default WhiteboardComponent;
