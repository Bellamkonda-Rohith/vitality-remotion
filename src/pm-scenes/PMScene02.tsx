import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PM_COLORS, SHADOWS } from "../styles/tokens";
import { FONT_MONO, FONT_SANS } from "../styles/fonts";
import { OrangeCore } from "../components/OrangeCore";
import { FilmAndGridOverlay } from "../components/FilmAndGridOverlay";
import beatTimings from "../data/beatTimings.json";

export const PMScene02: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isPortrait = height > width;
  const s2 = beatTimings.scenes[1];
  const cues = s2.cues;

  // Continuous camera dolly-in + 3D perspective tilt
  const camScale = interpolate(frame, [0, s2.durationFrames], [1.0, 1.05]);
  const exitFlip = interpolate(frame, [s2.durationFrames - 12, s2.durationFrames], [0, 90], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scanProgress = interpolate(frame, [4, cues.skinBreak + 8], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sugarPop = spring({ frame: Math.max(0, frame - cues.sugar), fps, config: { damping: 14, stiffness: 250 } });
  const sitPop = spring({ frame: Math.max(0, frame - cues.sitting), fps, config: { damping: 14, stiffness: 250 } });
  const crashPop = spring({ frame: Math.max(0, frame - cues.skinBreak), fps, config: { damping: 14, stiffness: 240 } });

  // Subtle camera-shake on SYSTEM_IMPACT lock-in
  const shakeX =
    frame >= cues.skinBreak && frame <= cues.skinBreak + 8
      ? Math.sin((frame - cues.skinBreak) * 2.5) * 6
      : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PM_COLORS.surface,
        justifyContent: "center",
        alignItems: "center",
        padding: isPortrait ? "90px 44px 250px" : "54px 96px 135px",
        overflow: "hidden",
      }}
    >
      <FilmAndGridOverlay dark={false} gridOpacity={0.12} />

      <div
        style={{
          width: "100%",
          maxWidth: 1220,
          display: "flex",
          flexDirection: "column",
          gap: 24,
          zIndex: 2,
          transform: `perspective(1400px) rotateY(${-3 + exitFlip}deg) rotateX(2deg) scale(${camScale}) translateX(${shakeX}px)`,
        }}
      >
        {/* Scanning Diagnostic Window */}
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
          {/* Volumetric Orange Laser Scan Bar */}
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: `${scanProgress}%`,
              width: 5,
              backgroundColor: PM_COLORS.orange,
              boxShadow: "0 0 28px 10px rgba(255, 107, 0, 0.55)",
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
                fontSize: isPortrait ? 44 : 58,
                letterSpacing: "-0.03em",
                color: PM_COLORS.ink,
              }}
            >
              What&apos;s actually <span style={{ color: PM_COLORS.destructive }}>breaking?</span>
            </div>
            <OrangeCore size={56} rotationDeg={frame * 3} />
          </div>
        </div>

        {/* 2 Error Cards */}
        <div style={{ display: "flex", flexDirection: isPortrait ? "column" : "row", gap: 24 }}>
          <div
            style={{
              flex: 1,
              backgroundColor: PM_COLORS.orangeWash,
              border: `2.5px solid ${PM_COLORS.ink}`,
              boxShadow: SHADOWS.brutal,
              borderRadius: 18,
              padding: "24px 28px",
              opacity: sugarPop,
              transform: `perspective(800px) rotateX(${(1 - sugarPop) * 20}deg) translateY(${(1 - sugarPop) * 20}px)`,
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
              transform: `perspective(800px) rotateX(${(1 - sitPop) * 20}deg) translateY(${(1 - sitPop) * 20}px)`,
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
