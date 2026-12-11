import React, { useId } from "react";
import { COLORS, SHADOWS } from "../styles/tokens";

interface VitalityOrbProps {
  size?: number;
  assemble?: number; // 0..1: 0 = 1px blueprint wireframe, 1 = glossy faceted orb
  wireframeDraw?: number; // 0..1: stroke dash draw-on progress
  alert?: boolean;
  glow?: boolean;
  rotationDeg?: number;
}

export const VitalityOrb: React.FC<VitalityOrbProps> = ({
  size = 180,
  assemble = 1,
  wireframeDraw = 1,
  alert = false,
  glow = false,
  rotationDeg = 0,
}) => {
  const gradId = useId();
  const primary = alert ? COLORS.alertRed : COLORS.primaryBlue;
  const dark = alert ? "#991B1B" : COLORS.deepNavy;
  const light = alert ? "#FCA5A5" : "#93C5FD";

  const perimeter = 520;
  const dashOffset = perimeter * (1 - Math.max(0, Math.min(1, wireframeDraw)));

  return (
    <div
      style={{
        width: size,
        height: size,
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        filter: glow
          ? `drop-shadow(${SHADOWS.blueGlow})`
          : "drop-shadow(0 18px 34px rgba(46, 91, 255, 0.25))",
        transform: `rotate(${rotationDeg}deg)`,
      }}
    >
      <svg width={size} height={size} viewBox="0 0 200 200" fill="none">
        <defs>
          <radialGradient id={gradId} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="32%" stopColor={light} />
            <stop offset="70%" stopColor={primary} />
            <stop offset="100%" stopColor={dark} />
          </radialGradient>
        </defs>
        {/* 1px Blueprint Wireframe Circle */}
        <circle
          cx="100"
          cy="100"
          r="82"
          stroke={primary}
          strokeWidth={assemble < 0.85 ? 2 : 1}
          strokeDasharray={perimeter}
          strokeDashoffset={dashOffset}
          opacity={assemble < 0.95 ? 0.9 : 0.2}
        />
        {/* Solid glossy sphere */}
        <circle cx="100" cy="100" r="82" fill={`url(#${gradId})`} opacity={assemble} />
        {/* Faceted geometric overlay */}
        <g
          stroke={assemble < 0.85 ? primary : "rgba(255,255,255,0.48)"}
          strokeWidth={assemble < 0.85 ? 2.2 : 1.4}
          strokeDasharray={300}
          strokeDashoffset={300 * (1 - Math.max(0, Math.min(1, wireframeDraw)))}
        >
          <polygon points="100,18 168,68 100,100" fill="rgba(255,255,255,0.16)" fillOpacity={assemble} />
          <polygon points="100,18 32,68 100,100" fill="rgba(255,255,255,0.3)" fillOpacity={assemble} />
          <polygon points="32,68 100,100 54,166" fill="rgba(46,91,255,0.2)" fillOpacity={assemble} />
          <polygon points="168,68 100,100 146,166" fill="rgba(15,23,42,0.16)" fillOpacity={assemble} />
          <polygon points="54,166 100,100 146,166" fill="rgba(15,23,42,0.24)" fillOpacity={assemble} />
        </g>
        {/* Specular highlight */}
        <ellipse
          cx="72"
          cy="60"
          rx="22"
          ry="11"
          transform="rotate(-28 72 60)"
          fill="#FFFFFF"
          opacity={0.7 * assemble}
        />
      </svg>
    </div>
  );
};
