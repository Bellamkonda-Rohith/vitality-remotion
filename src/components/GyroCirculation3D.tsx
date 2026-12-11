import React, { useMemo } from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { PM_COLORS } from "../styles/tokens";
import { OrangeCore } from "./OrangeCore";

interface GyroCirculation3DProps {
  speedBoost?: number; // 1..2.5
  flatten?: number; // 1 = full 3D gyro, 0.06 = flattened horizon line
}

export const GyroCirculation3D: React.FC<GyroCirculation3DProps> = ({
  speedBoost = 1,
  flatten = 1,
}) => {
  const frame = useCurrentFrame();

  const particles = useMemo(
    () =>
      Array.from({ length: 54 }, (_, i) => ({
        ring: i % 3,
        offset: (i / 54) * Math.PI * 2,
        baseSpeed: 0.035 + (i % 3) * 0.018,
        size: i % 4 === 0 ? 4.5 : i % 2 === 0 ? 3.2 : 2.2,
        isOrange: i % 3 !== 0,
      })),
    []
  );

  const rings = [
    { r: 95, tiltX: 58, tiltY: -18, rotSpeed: 0.9, color: PM_COLORS.orangeGlow },
    { r: 152, tiltX: 46, tiltY: 24, rotSpeed: -0.65, color: PM_COLORS.orange },
    { r: 212, tiltX: 64, tiltY: -8, rotSpeed: 0.45, color: "rgba(255,255,255,0.38)" },
  ];

  return (
    <div
      style={{
        position: "relative",
        width: 520,
        height: 440,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scaleY(${flatten})`,
      }}
    >
      <svg width="520" height="440" viewBox="-260 -220 520 440" style={{ overflow: "visible" }}>
        {rings.map((ring, rIdx) => {
          const rotZ = frame * ring.rotSpeed * speedBoost;
          return (
            <g
              key={ring.r}
              style={{
                transform: `perspective(1000px) rotateX(${ring.tiltX}deg) rotateY(${ring.tiltY}deg) rotateZ(${rotZ}deg)`,
              }}
            >
              <circle
                cx="0"
                cy="0"
                r={ring.r}
                fill="none"
                stroke={ring.color}
                strokeWidth={rIdx === 1 ? 3 : 1.6}
                strokeDasharray={rIdx === 2 ? "10 8" : undefined}
                style={rIdx <= 1 ? { filter: "drop-shadow(0 0 12px rgba(255,107,0,0.75))" } : undefined}
              />
              {particles
                .filter((p) => p.ring === rIdx)
                .map((p, pIdx) => {
                  const theta = p.offset + frame * p.baseSpeed * speedBoost;
                  const px = Math.cos(theta) * ring.r;
                  const py = Math.sin(theta) * ring.r;
                  return (
                    <circle
                      key={pIdx}
                      cx={px}
                      cy={py}
                      r={p.size}
                      fill={p.isOrange ? PM_COLORS.orangeGlow : "#FFFFFF"}
                      opacity={interpolate(Math.sin(theta), [-1, 1], [0.45, 1])}
                    />
                  );
                })}
            </g>
          );
        })}
      </svg>

      <div style={{ position: "absolute", opacity: flatten > 0.2 ? 1 : 0 }}>
        <OrangeCore size={70} rotationDeg={frame * 2.8 * speedBoost} />
      </div>
    </div>
  );
};
