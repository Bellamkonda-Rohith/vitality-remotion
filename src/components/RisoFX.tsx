import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { RISO_COLORS } from "../styles/tokens";
import audioEnvelope from "../data/audioEnvelope.json";

export function getVoiceEnergy(globalFrame: number): number {
  const arr = audioEnvelope.envelope as number[];
  const idx = Math.max(0, Math.min(arr.length - 1, Math.round(globalFrame)));
  return arr[idx] ?? 0;
}

interface RisoRibbonWipeProps {
  durationFrames: number;
  color?: string;
}

export const RisoRibbonWipe: React.FC<RisoRibbonWipeProps> = ({
  durationFrames,
  color = RISO_COLORS.coral,
}) => {
  const frame = useCurrentFrame();
  const start = durationFrames - 11;
  if (frame < start) return null;

  const prog = interpolate(frame, [start, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const x = interpolate(prog, [0, 1], [1980, -200]);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 55, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: -60,
          bottom: -60,
          left: x,
          width: 420,
          backgroundColor: color,
          borderLeft: `6px solid ${RISO_COLORS.ink}`,
          borderRight: `6px solid ${RISO_COLORS.ink}`,
          transform: "skewX(-10deg)",
          boxShadow: `-18px 0 0 ${RISO_COLORS.lime}`,
        }}
      />
    </AbsoluteFill>
  );
};

interface RisoCursorProps {
  waypoints: Array<{ frame: number; x: number; y: number }>;
}

export const RisoCursor: React.FC<RisoCursorProps> = ({ waypoints }) => {
  const frame = useCurrentFrame();
  if (waypoints.length === 0) return null;

  let cx = waypoints[0].x;
  let cy = waypoints[0].y;
  let clicking = false;

  for (let i = 0; i < waypoints.length - 1; i++) {
    const a = waypoints[i];
    const b = waypoints[i + 1];
    if (frame >= a.frame && frame <= b.frame) {
      cx = interpolate(frame, [a.frame, b.frame], [a.x, b.x], { extrapolateRight: "clamp" });
      cy = interpolate(frame, [a.frame, b.frame], [a.y, b.y], { extrapolateRight: "clamp" });
      if (Math.abs(frame - b.frame) <= 3) clicking = true;
      break;
    } else if (frame > b.frame) {
      cx = b.x;
      cy = b.y;
      if (Math.abs(frame - b.frame) <= 3) clicking = true;
    }
  }

  return (
    <div
      style={{
        position: "absolute",
        left: cx,
        top: cy,
        zIndex: 45,
        pointerEvents: "none",
        transform: `scale(${clicking ? 0.82 : 1})`,
      }}
    >
      <svg width="42" height="42" viewBox="0 0 24 24">
        <path
          d="M4 2L20 11L12.5 13.5L10 21L4 2Z"
          fill={RISO_COLORS.ink}
          stroke={RISO_COLORS.lime}
          strokeWidth="2"
        />
      </svg>
    </div>
  );
};

interface MaskingTapeProps {
  startFrame?: number;
  angle?: number;
  width?: number;
}

export const MaskingTape: React.FC<MaskingTapeProps> = ({
  startFrame = 0,
  angle = -18,
  width = 82,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slap = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 12, stiffness: 280 },
  });

  return (
    <div
      style={{
        width,
        height: 24,
        backgroundColor: "rgba(229, 222, 201, 0.88)",
        borderLeft: "2px dashed rgba(17,17,17,0.22)",
        borderRight: "2px dashed rgba(17,17,17,0.22)",
        boxShadow: "0 2px 6px rgba(17,17,17,0.18)",
        transform: `rotate(${angle}deg) scale(${1.35 - 0.35 * slap})`,
        opacity: slap,
        pointerEvents: "none",
      }}
    />
  );
};
