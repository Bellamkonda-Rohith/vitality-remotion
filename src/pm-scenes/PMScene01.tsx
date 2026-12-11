import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PM_COLORS, SHADOWS } from "../styles/tokens";
import { FONT_MONO, FONT_ORBITRON, FONT_SANS } from "../styles/fonts";
import beatTimings from "../data/beatTimings.json";

const ASCII_CHARS = ["0", "1", "#", "*", "+", ":", ".", "/", "X", "%"];

export const PMScene01: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isPortrait = height > width;
  const cues = beatTimings.scenes[0].cues;

  const isLightCut = frame >= cues.skin;
  const flashPop = spring({ frame: Math.max(0, frame - cues.creams), fps, config: { damping: 14, stiffness: 280 } });
  const sysPop = spring({ frame: Math.max(0, frame - cues.system), fps, config: { damping: 16, stiffness: 220 } });
  const skinPop = spring({ frame: Math.max(0, frame - cues.skin), fps, config: { damping: 16, stiffness: 220 } });
  const insidePop = spring({ frame: Math.max(0, frame - cues.inside), fps, config: { damping: 16, stiffness: 220 } });

  const secStr = String(Math.floor(frame / fps)).padStart(2, "0");
  const frmStr = String(frame % fps).padStart(2, "0");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: isLightCut ? PM_COLORS.bg : PM_COLORS.black,
        justifyContent: "center",
        alignItems: "center",
        padding: isPortrait ? "90px 48px 260px" : "60px 100px 150px",
        overflow: "hidden",
      }}
    >
      {/* @kloss_xyz style ASCII Matrix Field (Dark Hook) */}
      {!isLightCut && (
        <>
          <AbsoluteFill
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(18, 1fr)",
              gap: 8,
              padding: 28,
              opacity: 0.24,
              pointerEvents: "none",
              fontFamily: FONT_MONO,
              fontSize: 18,
              color: PM_COLORS.muted,
            }}
          >
            {Array.from({ length: 18 * 14 }).map((_, i) => {
              const tick = Math.floor((frame + i * 3) / 6);
              const ch = ASCII_CHARS[(tick + i) % ASCII_CHARS.length];
              const isOrange = (tick + i) % 19 === 0;
              return (
                <span key={i} style={{ color: isOrange ? PM_COLORS.orange : "#525252", textAlign: "center" }}>
                  {ch}
                </span>
              );
            })}
          </AbsoluteFill>

          {/* Mono HUD Corners */}
          <div
            style={{
              position: "absolute",
              top: 44,
              left: 44,
              right: 44,
              display: "flex",
              justifyContent: "space-between",
              fontFamily: FONT_MONO,
              fontSize: 18,
              color: "#A3A3A3",
            }}
          >
            <span>SYSTEM · 01%</span>
            <span style={{ color: PM_COLORS.orange }}>● LIVE</span>
            <span>00:{secStr}:{frmStr}</span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 16,
              zIndex: 1,
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 22,
                color: "#A3A3A3",
                letterSpacing: "0.08em",
              }}
            >
              EXPENSIVE
            </div>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontWeight: 800,
                fontSize: isPortrait ? 112 : 132,
                lineHeight: 0.92,
                letterSpacing: "-0.04em",
                color: frame >= cues.creams ? PM_COLORS.orange : PM_COLORS.bg,
                transform: `scale(${frame >= cues.creams ? 0.9 + 0.1 * flashPop : 1})`,
              }}
            >
              CREAMS
            </div>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontWeight: 700,
                fontSize: isPortrait ? 38 : 44,
                letterSpacing: "-0.03em",
                color: PM_COLORS.bg,
                opacity: sysPop,
                transform: `translateY(${(1 - sysPop) * 18}px)`,
              }}
            >
              WON&apos;T FIX A TIRED SYSTEM.
            </div>
          </div>
        </>
      )}

      {/* Prompt-Motion Gallery White Cut + Orbitron PRO Badge */}
      {isLightCut && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            transform: `scale(${0.92 + 0.08 * skinPop})`,
            opacity: skinPop,
          }}
        >
          <div
            style={{
              backgroundColor: PM_COLORS.orange,
              color: PM_COLORS.bg,
              borderRadius: 999,
              padding: "10px 26px",
              fontFamily: FONT_ORBITRON,
              fontWeight: 900,
              fontSize: 24,
              letterSpacing: "0.06em",
              boxShadow: SHADOWS.orangeGlow,
            }}
          >
            ▶ SYSTEM PRO
          </div>

          <div
            style={{
              fontFamily: FONT_SANS,
              fontWeight: 800,
              fontSize: isPortrait ? 60 : 72,
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
              color: PM_COLORS.ink,
              textAlign: "center",
              maxWidth: 900,
            }}
          >
            Built from the{" "}
            <span style={{ color: PM_COLORS.orange }}>inside.</span>
          </div>

          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
            {["Clean Skin", "Strong Hair", "Fit Body"].map((label, idx) => {
              const active = idx === 2 && insidePop > 0.5;
              return (
                <div
                  key={label}
                  style={{
                    backgroundColor: active ? PM_COLORS.ink : PM_COLORS.surface,
                    color: active ? PM_COLORS.bg : PM_COLORS.ink,
                    border: `1.5px solid ${active ? PM_COLORS.ink : PM_COLORS.border}`,
                    borderRadius: 999,
                    padding: "14px 28px",
                    fontFamily: FONT_SANS,
                    fontWeight: 700,
                    fontSize: 26,
                  }}
                >
                  {label}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
