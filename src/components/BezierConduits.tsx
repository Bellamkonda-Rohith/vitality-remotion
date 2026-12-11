import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { PM_COLORS } from "../styles/tokens";

interface BezierConduitsProps {
  cueFrames: number[]; // [protein, fiber, zinc, water]
  collapse?: number; // 0..1 collapse inward at end of Scene 3
}

export const BezierConduits: React.FC<BezierConduitsProps> = ({
  cueFrames,
  collapse = 0,
}) => {
  const frame = useCurrentFrame();

  // Origin: OrangeCore inside left card; Targets: 4 ports on the 2x2 grid
  const targets = [
    { x: 470, y: 110 },
    { x: 930, y: 110 },
    { x: 470, y: 315 },
    { x: 930, y: 315 },
  ];

  const startX = 120;
  const startY = 210;

  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 1280 460"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 5,
        overflow: "visible",
      }}
    >
      {targets.map((t, idx) => {
        const cueF = cueFrames[idx] ?? 0;
        const draw = interpolate(frame, [cueF - 10, cueF + 8], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const isActive = frame >= cueF;
        const pulsePos = interpolate(frame, [cueF - 4, cueF + 14], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        const tx = interpolate(collapse, [0, 1], [t.x, startX]);
        const ty = interpolate(collapse, [0, 1], [t.y, startY]);
        const cx1 = startX + (tx - startX) * 0.45;
        const cx2 = startX + (tx - startX) * 0.65;
        const pathD = `M ${startX} ${startY} C ${cx1} ${startY}, ${cx2} ${ty}, ${tx} ${ty}`;

        // Approximate pulse position along cubic Bezier
        const u = pulsePos;
        const px =
          (1 - u) ** 3 * startX +
          3 * (1 - u) ** 2 * u * cx1 +
          3 * (1 - u) * u ** 2 * cx2 +
          u ** 3 * tx;
        const py =
          (1 - u) ** 3 * startY +
          3 * (1 - u) ** 2 * u * startY +
          3 * (1 - u) * u ** 2 * ty +
          u ** 3 * ty;

        return (
          <g key={idx}>
            <path
              d={pathD}
              fill="none"
              stroke={isActive ? PM_COLORS.orange : "rgba(255,255,255,0.28)"}
              strokeWidth={isActive ? 3.2 : 1.5}
              strokeDasharray="960"
              strokeDashoffset={960 * (1 - draw)}
              opacity={1 - collapse}
              style={isActive ? { filter: "drop-shadow(0 0 8px rgba(255,107,0,0.65))" } : undefined}
            />
            {pulsePos > 0 && pulsePos < 1 && collapse < 0.2 && (
              <circle
                cx={px}
                cy={py}
                r={7}
                fill="#FFFFFF"
                stroke={PM_COLORS.orange}
                strokeWidth="3"
                style={{ filter: "drop-shadow(0 0 12px #FF6B00)" }}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
};
