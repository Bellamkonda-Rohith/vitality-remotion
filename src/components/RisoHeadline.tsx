import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { RISO_COLORS } from "../styles/tokens";
import { FONT_ANTON } from "../styles/fonts";

interface RisoHeadlineProps {
  text: string;
  startFrame?: number;
  fontSize?: number;
  color?: string;
  inverted?: boolean;
}

export const RisoHeadline: React.FC<RisoHeadlineProps> = ({
  text,
  startFrame = 0,
  fontSize = 150,
  color = RISO_COLORS.ink,
  inverted = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Rubber-band spot-color misregistration snap (8px -> 2px subtle print offset)
  const snap = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 11, stiffness: 260, mass: 0.7 },
  });

  const offset = interpolate(snap, [0, 1], [10, 2]);

  return (
    <div style={{ position: "relative", display: "inline-block", lineHeight: 0.9 }}>
      {/* Acid-Lime Spot Plate */}
      <span
        style={{
          position: "absolute",
          left: -offset,
          top: offset * 0.6,
          fontFamily: FONT_ANTON,
          fontSize,
          color: RISO_COLORS.lime,
          opacity: inverted ? 0.55 : 0.75,
          mixBlendMode: inverted ? "screen" : "multiply",
          pointerEvents: "none",
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </span>

      {/* Electric Coral Spot Plate */}
      <span
        style={{
          position: "absolute",
          left: offset,
          top: -offset * 0.6,
          fontFamily: FONT_ANTON,
          fontSize,
          color: RISO_COLORS.coral,
          opacity: inverted ? 0.5 : 0.65,
          mixBlendMode: inverted ? "screen" : "multiply",
          pointerEvents: "none",
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </span>

      {/* Main Ink Plate */}
      <span
        style={{
          position: "relative",
          fontFamily: FONT_ANTON,
          fontSize,
          color,
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </span>
    </div>
  );
};
