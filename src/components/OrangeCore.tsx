import React from "react";
import { PM_COLORS } from "../styles/tokens";

interface OrangeCoreProps {
  size?: number;
  ringScale?: number;
  rotationDeg?: number;
  glow?: boolean;
}

export const OrangeCore: React.FC<OrangeCoreProps> = ({
  size = 64,
  ringScale = 1,
  rotationDeg = 0,
  glow = true,
}) => {
  return (
    <div
      style={{
        width: size,
        height: size,
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `rotate(${rotationDeg}deg)`,
        filter: glow ? "drop-shadow(0 0 22px rgba(249, 115, 22, 0.75))" : undefined,
      }}
    >
      <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
        <circle
          cx="50"
          cy="50"
          r={42 * ringScale}
          fill="none"
          stroke={PM_COLORS.orange}
          strokeWidth="2"
          strokeDasharray="8 6"
          opacity="0.85"
        />
        <polygon points="50,16 80,50 50,84 20,50" fill={PM_COLORS.orange} />
        <circle cx="50" cy="50" r="10" fill={PM_COLORS.bg} />
      </svg>
    </div>
  );
};
