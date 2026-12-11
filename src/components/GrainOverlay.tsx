import React, { useId } from "react";
import { AbsoluteFill } from "remotion";

export const GrainOverlay: React.FC<{ opacity?: number }> = ({ opacity = 0.045 }) => {
  const filterId = useId();
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity, mixBlendMode: "multiply" }}>
      <svg width="100%" height="100%">
        <filter id={filterId}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${filterId})`} />
      </svg>
    </AbsoluteFill>
  );
};
