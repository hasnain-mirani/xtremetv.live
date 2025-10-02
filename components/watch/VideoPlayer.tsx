"use client";
import React from "react";

type Props = { src?: string };

const VideoPlayer: React.FC<Props> = ({ src }) => {
  return (
    <div className="aspect-video w-full rounded-xl border grid place-items-center">
      <span className="text-sm text-gray-500">
        Video Player Placeholder {src ? `(src: ${src})` : ""}
      </span>
    </div>
  );
};

export default VideoPlayer;
