import React, { useId } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

interface FilmAndGridOverlayProps {
  dark?: boolean;
  gridOpacity?: number;
  grainOpacity?: number;
}

export const FilmAndGridOverlay: React.FC<FilmAndGridOverlayProps> = ({
  dark = false,
  gridOpacity = 0.08,
  grainOpacity = 0.035,
}) => {
  const frame = useCurrentFrame();
  const filterId = useId();
  const lineColor = dark ? "rgba(255, 255, 255, 0.55)" : "rgba(7, 7, 8, 0.35)";

  // Subtle animated grain shift per frame
  const gx = ((frame * 17) % 90) - 45;
  const gy = ((frame * 29) % 90) - 45;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 40, overflow: "hidden" }}>
      {/* Crisp 1px Architectural Grid + Intersection Crosshairs */}
      <AbsoluteFill
        style={{
          opacity: gridOpacity,
          backgroundImage: `linear-gradient(to right, ${lineColor} 1px, transparent 1px), linear-gradient(to bottom, ${lineColor} 1px, transparent 1px)`,
          backgroundSize: "120px 120px",
        }}
      />

      {/* Subtle 3.5% Animated Analog Film Grain */}
      <AbsoluteFill
        style={{
          opacity: grainOpacity,
          mixBlendMode: dark ? "screen" : "multiply",
          transform: `translate(${gx}px, ${gy}px) scale(1.15)`,
        }}
      >
        <svg width="100%" height="100%">
          <filter id={filterId}>
            <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#${filterId})`} />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
