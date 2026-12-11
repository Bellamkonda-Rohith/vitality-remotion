import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PM_COLORS, SHADOWS } from "../styles/tokens";
import { FONT_MONO, FONT_SANS } from "../styles/fonts";
import { OrangeCore } from "../components/OrangeCore";
import beatTimings from "../data/beatTimings.json";

export const PMScene02: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isPortrait = height > width;
  const s2 = beatTimings.scenes[1];
  const cues = s2.cues;

  // Pick up leftward momentum from Scene 1
  const entryX = interpolate(frame, [0, 14], [140, 0], { extrapolateRight: "clamp" });
  const exitX = interpolate(frame, [s2.durationFrames - 12, s2.durationFrames], [0, -140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Animated laser scanline sweeping across the diagnostic window
  const scanProgress = interpolate(frame, [6, cues.skinBreak + 10], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sugarPop = spring({ frame: Math.max(0, frame - cues.sugar), fps, config: { damping: 14, stiffness: 250 } });
  const sitPop = spring({ frame: Math.max(0, frame - cues.sitting), fps, config: { damping: 14, stiffness: 250 } });
  const crashPop = spring({ frame: Math.max(0, frame - cues.skinBreak), fps, config: { damping: 15, stiffness: 230 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PM_COLORS.surface,
        justifyContent: "center",
        alignItems: "center",
        padding: isPortrait ? "90px 44px 250px" : "54px 96px 135px",
      }}
    >
      {/* Swiss Blueprint Grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(to right, ${PM_COLORS.border} 1px, transparent 1px), linear-gradient(to bottom, ${PM_COLORS.border} 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          opacity: 0.75,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          width: "100%",
          maxWidth: 1180,
          display: "flex",
          flexDirection: "column",
          gap: 24,
          zIndex: 1,
          transform: `translateX(${entryX + exitX}px)`,
        }}
      >
        {/* Scanning Diagnostic Header Window */}
        <div
          style={{
            position: "relative",
            backgroundColor: PM_COLORS.bg,
            border: `2.5px solid ${PM_COLORS.ink}`,
            boxShadow: SHADOWS.brutal,
            borderRadius: 18,
            overflow: "hidden",
          }}
        >
          {/* Moving Laser Scanline */}
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: `${scanProgress}%`,
              width: 4,
              backgroundColor: PM_COLORS.orange,
              boxShadow: "0 0 24px 6px rgba(249, 115, 22, 0.55)",
              opacity: scanProgress < 99 ? 1 : 0,
              zIndex: 3,
            }}
          />

          <div
            style={{
              backgroundColor: PM_COLORS.ink,
              color: PM_COLORS.bg,
              padding: "12px 24px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontFamily: FONT_MONO,
              fontSize: 18,
            }}
          >
            <span>DIAGNOSTIC.EXE · SCANNING</span>
            <span style={{ color: PM_COLORS.orange }}>
              {scanProgress < 98 ? `${Math.round(scanProgress)}%` : "[2 ANOMALIES DETECTED]"}
            </span>
          </div>

          <div style={{ padding: "26px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontWeight: 800,
                fontSize: isPortrait ? 44 : 56,
                letterSpacing: "-0.03em",
                color: PM_COLORS.ink,
              }}
            >
              What&apos;s actually <span style={{ color: PM_COLORS.destructive }}>breaking?</span>
            </div>
            <OrangeCore size={56} rotationDeg={frame * 3} />
          </div>
        </div>

        {/* Animated SVG Connector Lines from Scanner to Error Cards */}
        <div style={{ position: "relative", display: "flex", flexDirection: isPortrait ? "column" : "row", gap: 24 }}>
          <div
            style={{
              flex: 1,
              backgroundColor: PM_COLORS.orangeWash,
              border: `2.5px solid ${PM_COLORS.ink}`,
              boxShadow: SHADOWS.brutal,
              borderRadius: 18,
              padding: "24px 28px",
              opacity: sugarPop,
              transform: `perspective(800px) rotateX(${(1 - sugarPop) * 18}deg) translateY(${(1 - sugarPop) * 20}px)`,
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: PM_COLORS.orange, fontWeight: 700 }}>
              ERR_01 · FUEL DEFICIT
            </div>
            <div style={{ fontFamily: FONT_SANS, fontWeight: 800, fontSize: 32, color: PM_COLORS.ink, marginTop: 6 }}>
              Sugar Spikes &amp; Low Water
            </div>
          </div>

          <div
            style={{
              flex: 1,
              backgroundColor: "#FEF2F2",
              border: `2.5px solid ${PM_COLORS.ink}`,
              boxShadow: SHADOWS.brutal,
              borderRadius: 18,
              padding: "24px 28px",
              opacity: sitPop,
              transform: `perspective(800px) rotateX(${(1 - sitPop) * 18}deg) translateY(${(1 - sitPop) * 20}px)`,
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: PM_COLORS.destructive, fontWeight: 700 }}>
              ERR_02 · FLOW STAGNATION
            </div>
            <div style={{ fontFamily: FONT_SANS, fontWeight: 800, fontSize: 32, color: PM_COLORS.ink, marginTop: 6 }}>
              Sitting All Day
            </div>
          </div>
        </div>

        {/* System Crash Output */}
        <div
          style={{
            backgroundColor: PM_COLORS.ink,
            color: PM_COLORS.bg,
            border: `2.5px solid ${PM_COLORS.ink}`,
            boxShadow: SHADOWS.brutal,
            borderRadius: 18,
            padding: "20px 28px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            opacity: crashPop,
            transform: `scale(${0.92 + 0.08 * crashPop})`,
          }}
        >
          <span style={{ fontFamily: FONT_MONO, fontSize: 20, color: PM_COLORS.orange }}>SYSTEM_IMPACT:</span>
          <span style={{ fontFamily: FONT_SANS, fontWeight: 800, fontSize: 28 }}>
            Breakouts · Hair Thinning · Energy Crash
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
