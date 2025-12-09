
import React, { forwardRef } from 'react';

interface Props {
  className?: string;
}

export const VideoFeed = forwardRef<HTMLVideoElement, Props>(({ className }, ref) => {
  return (
    <video
      ref={ref}
      // Added grayscale and high contrast to simulate "Sensor Mode" visual.
      // -scale-x-100 mirrors the feed for intuitive interaction.
      className={`object-cover -scale-x-100 grayscale contrast-125 brightness-110 ${className}`}
      autoPlay
      playsInline
      muted
    />
  );
});

VideoFeed.displayName = 'VideoFeed';
