import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PM_COLORS, SHADOWS } from "../styles/tokens";
import { FONT_MONO, FONT_SANS } from "../styles/fonts";
import beatTimings from "../data/beatTimings.json";

export const PMScene05: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isPortrait = height > width;
  const s5 = beatTimings.scenes[4];
  const cues = s5.cues;

  const pct = Math.round(
    interpolate(frame, [0, cues.repairs, cues.hair + 18], [37, 88, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  // Night-to-morning horizon atmospheric bloom
  const dawnProgress = interpolate(frame, [0, s5.durationFrames - 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const deepPop = spring({ frame: Math.max(0, frame - cues.deepRest), fps, config: { damping: 18, stiffness: 190 } });
  const repairPop = spring({ frame: Math.max(0, frame - cues.repairs), fps, config: { damping: 15, stiffness: 220 } });
  const hairPop = spring({ frame: Math.max(0, frame - cues.hair), fps, config: { damping: 15, stiffness: 220 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PM_COLORS.black,
        justifyContent: "center",
        alignItems: "center",
        padding: isPortrait ? "90px 44px 250px" : "60px 100px 140px",
        overflow: "hidden",
      }}
    >
      {/* Night-to-Morning Atmospheric Horizon Glow */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 90% 55% at 50% ${112 - dawnProgress * 28}%, rgba(249, 115, 22, ${0.18 + dawnProgress * 0.34}) 0%, rgba(254, 110, 0, ${0.08 + dawnProgress * 0.12}) 42%, transparent 78%)`,
          pointerEvents: "none",
        }}
      />

      {/* Rising Dawn Horizon Line */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: `${12 + dawnProgress * 22}%`,
          height: 2,
          background: "linear-gradient(90deg, transparent, rgba(249,115,22,0.85), transparent)",
          opacity: 0.7,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          width: "100%",
          maxWidth: 1020,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
          zIndex: 1,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
            fontFamily: FONT_MONO,
            fontSize: 17,
            color: "#A3A3A3",
          }}
        >
          <span>PILLAR 03 · NIGHT-TO-DAWN REPAIR</span>
          <span style={{ color: PM_COLORS.orange }}>
            {dawnProgress < 0.5 ? "● DEEP SLEEP" : "☀ DAWN REBUILD"}
          </span>
        </div>

        <div
          style={{
            fontFamily: FONT_SANS,
            fontWeight: 800,
            fontSize: isPortrait ? 54 : 68,
            letterSpacing: "-0.03em",
            color: PM_COLORS.bg,
            textAlign: "center",
          }}
        >
          7–8h <span style={{ color: PM_COLORS.orange }}>Deep Sleep.</span>
        </div>

        {/* Integrated Progress & Repair Waveform Card */}
        <div
          style={{
            width: "100%",
            backgroundColor: "rgba(10, 10, 10, 0.86)",
            border: "1px solid rgba(249, 115, 22, 0.35)",
            borderRadius: 22,
            padding: "30px 36px",
            boxShadow: SHADOWS.orangeGlow,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontFamily: FONT_MONO, fontSize: 18, color: "#D4D4D4" }}>RECOVERY_INDEX</span>
            <span style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 38, color: PM_COLORS.orange }}>
              {pct}%
            </span>
          </div>

          <div style={{ width: "100%", height: 14, backgroundColor: "#171717", borderRadius: 999, overflow: "hidden" }}>
            <div
              style={{
                width: `${pct}%`,
                height: "100%",
                background: "linear-gradient(90deg, #EA580C, #F97316, #FDBA74)",
                boxShadow: "0 0 22px rgba(249,115,22,0.85)",
              }}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 7, height: 68, opacity: deepPop }}>
            {Array.from({ length: 32 }).map((_, i) => {
              const h = 14 + Math.abs(Math.sin(frame * 0.16 + i * 0.48)) * 50;
              return (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: h,
                    borderRadius: 999,
                    backgroundColor: i % 4 === 0 ? PM_COLORS.bg : PM_COLORS.orange,
                    opacity: 0.88,
                  }}
                />
              );
            })}
          </div>
        </div>

        <div style={{ display: "flex", gap: 18, flexWrap: "wrap", justifyContent: "center" }}>
          <div
            style={{
              border: `1.5px solid ${PM_COLORS.orange}`,
              backgroundColor: "rgba(249,115,22,0.16)",
              color: PM_COLORS.bg,
              borderRadius: 999,
              padding: "12px 26px",
              fontFamily: FONT_MONO,
              fontSize: 18,
              opacity: repairPop,
              transform: `scale(${0.9 + 0.1 * repairPop})`,
            }}
          >
            ✓ SKIN COLLAGEN REPAIR
          </div>
          <div
            style={{
              border: "1.5px solid #FFFFFF",
              backgroundColor: "rgba(255,255,255,0.1)",
              color: PM_COLORS.bg,
              borderRadius: 999,
              padding: "12px 26px",
              fontFamily: FONT_MONO,
              fontSize: 18,
              opacity: hairPop,
              transform: `scale(${0.9 + 0.1 * hairPop})`,
            }}
          >
            ✓ HAIR FOLLICLE GROWTH
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
