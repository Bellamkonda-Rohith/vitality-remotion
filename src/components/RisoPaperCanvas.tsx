import React, { useId } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { RISO_COLORS } from "../styles/tokens";
import { FONT_BRICOLAGE, FONT_SPACE_MONO } from "../styles/fonts";

interface RisoPaperCanvasProps {
  inverted?: boolean;
  children: React.ReactNode;
}

export const RisoPaperCanvas: React.FC<RisoPaperCanvasProps> = ({ inverted = false, children }) => {
  const frame = useCurrentFrame();
  const grainId = useId();
  const bg = inverted ? RISO_COLORS.ink : RISO_COLORS.cream;
  const fg = inverted ? RISO_COLORS.cream : RISO_COLORS.ink;
  const gx = ((frame * 13) % 80) - 40;
  const gy = ((frame * 23) % 80) - 40;

  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden" }}>
      {/* Subtle Halftone Dot Vignette */}
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${fg} 1px, transparent 1px)`,
          backgroundSize: "18px 18px",
          opacity: inverted ? 0.06 : 0.045,
          pointerEvents: "none",
        }}
      />

      {/* Left & Right Print Registration Crosshairs */}
      <div
        style={{
          position: "absolute",
          left: 44,
          top: "44%",
          width: 28,
          height: 28,
          pointerEvents: "none",
          opacity: 0.65,
          zIndex: 30,
        }}
      >
        <svg width="28" height="28" viewBox="0 0 28 28">
          <circle cx="14" cy="14" r="9" fill="none" stroke={fg} strokeWidth="1.5" />
          <line x1="0" y1="14" x2="28" y2="14" stroke={fg} strokeWidth="1.5" />
          <line x1="14" y1="0" x2="14" y2="28" stroke={fg} strokeWidth="1.5" />
        </svg>
      </div>
      <div
        style={{
          position: "absolute",
          right: 44,
          top: "44%",
          width: 28,
          height: 28,
          pointerEvents: "none",
          opacity: 0.65,
          zIndex: 30,
        }}
      >
        <svg width="28" height="28" viewBox="0 0 28 28">
          <circle cx="14" cy="14" r="9" fill="none" stroke={fg} strokeWidth="1.5" />
          <line x1="0" y1="14" x2="28" y2="14" stroke={fg} strokeWidth="1.5" />
          <line x1="14" y1="0" x2="14" y2="28" stroke={fg} strokeWidth="1.5" />
        </svg>
      </div>

      {/* Bottom-Left 5-Color Screen-Print Swatch Bar */}
      <div
        style={{
          position: "absolute",
          left: 48,
          bottom: 44,
          display: "flex",
          flexDirection: "column",
          border: `1.5px solid ${fg}`,
          zIndex: 30,
          pointerEvents: "none",
        }}
      >
        {[RISO_COLORS.teal, RISO_COLORS.lime, RISO_COLORS.paperWhite, RISO_COLORS.coral, RISO_COLORS.ink].map(
          (c) => (
            <div key={c} style={{ width: 22, height: 28, backgroundColor: c }} />
          )
        )}
      </div>

      {children}

      {/* Archival Paper Grain Overlay */}
      <AbsoluteFill
        style={{
          opacity: inverted ? 0.05 : 0.045,
          mixBlendMode: inverted ? "screen" : "multiply",
          transform: `translate(${gx}px, ${gy}px) scale(1.15)`,
          pointerEvents: "none",
          zIndex: 40,
        }}
      >
        <svg width="100%" height="100%">
          <filter id={grainId}>
            <feTurbulence type="fractalNoise" baseFrequency="0.88" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#${grainId})`} />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

interface FigmaPointerTagProps {
  label: string;
  sub?: string;
  color: "lime" | "coral";
  side: "left" | "right";
  pop: number; // 0..1 spring
}

export const FigmaPointerTag: React.FC<FigmaPointerTagProps> = ({
  label,
  sub,
  color,
  side,
  pop,
}) => {
  const bg = color === "lime" ? RISO_COLORS.lime : RISO_COLORS.coral;
  const textCol = color === "lime" ? RISO_COLORS.ink : "#FFFFFF";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: side === "left" ? "row" : "row-reverse",
        alignItems: "center",
        gap: 0,
        transform: `scale(${0.75 + 0.25 * pop})`,
        opacity: pop,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        {/* Pointed Ribbon Badge */}
        <div
          style={{
            backgroundColor: bg,
            color: textCol,
            padding: "10px 26px",
            borderRadius: 6,
            fontFamily: FONT_BRICOLAGE,
            fontWeight: 800,
            fontSize: 28,
            letterSpacing: "0.02em",
            boxShadow: `4px 4px 0px ${RISO_COLORS.ink}`,
            border: `2px solid ${RISO_COLORS.ink}`,
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </div>
        {sub && (
          <div
            style={{
              backgroundColor: RISO_COLORS.paperWhite,
              color: RISO_COLORS.ink,
              border: `2px solid ${RISO_COLORS.ink}`,
              borderRadius: 999,
              padding: "3px 16px",
              fontFamily: FONT_SPACE_MONO,
              fontWeight: 700,
              fontSize: 16,
              whiteSpace: "nowrap",
            }}
          >
            {sub}
          </div>
        )}
      </div>

      {/* Ink Connector Line + Dot */}
      <div style={{ display: "flex", alignItems: "center", flexDirection: side === "left" ? "row" : "row-reverse" }}>
        <div style={{ width: 64, height: 2.5, backgroundColor: RISO_COLORS.ink }} />
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: 999,
            backgroundColor: RISO_COLORS.paperWhite,
            border: `2.5px solid ${RISO_COLORS.ink}`,
          }}
        />
      </div>
    </div>
  );
};
