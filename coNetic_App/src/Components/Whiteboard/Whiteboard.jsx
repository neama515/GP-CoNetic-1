import React from "react";
import { useWhiteboard } from "@videosdk.live/react-sdk";

function WhiteboardComponent({ isWhiteboardActive, whiteboardUrl }) {
  return (
    <div className="flex justify-center items-center w-full">
      {isWhiteboardActive && whiteboardUrl && (
        <iframe src={whiteboardUrl} width="800" height="600" title="Whiteboard"></iframe>
      )}
    </div>
  );
}

export default WhiteboardComponent;