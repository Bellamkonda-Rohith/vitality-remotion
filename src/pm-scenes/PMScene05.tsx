import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PM_COLORS, SHADOWS } from "../styles/tokens";
import { FONT_MONO, FONT_SANS } from "../styles/fonts";
import beatTimings from "../data/beatTimings.json";

export const PMScene05: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isPortrait = height > width;
  const cues = beatTimings.scenes[4].cues;

  const pct = Math.round(
    interpolate(frame, [0, cues.repairs, cues.hair + 18], [37, 88, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const deepPop = spring({ frame: Math.max(0, frame - cues.deepRest), fps, config: { damping: 18, stiffness: 190 } });
  const repairPop = spring({ frame: Math.max(0, frame - cues.repairs), fps, config: { damping: 16, stiffness: 210 } });
  const hairPop = spring({ frame: Math.max(0, frame - cues.hair), fps, config: { damping: 16, stiffness: 210 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PM_COLORS.black,
        justifyContent: "center",
        alignItems: "center",
        padding: isPortrait ? "90px 44px 250px" : "60px 100px 140px",
      }}
    >
      {/* @Math_files / @ayushunleashed HUD Crosshair Lines */}
      <AbsoluteFill style={{ pointerEvents: "none", opacity: 0.22 }}>
        <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, backgroundColor: "#525252" }} />
        <div style={{ position: "absolute", top: "48%", left: 0, right: 0, height: 1, backgroundColor: "#525252" }} />
      </AbsoluteFill>

      <div
        style={{
          width: "100%",
          maxWidth: 940,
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
            fontSize: 16,
            color: "#A3A3A3",
          }}
        >
          <span>PILLAR 03 · REPAIR</span>
          <span style={{ color: PM_COLORS.orange }}>● REC NIGHT_CYCLE</span>
        </div>

        <div
          style={{
            fontFamily: FONT_SANS,
            fontWeight: 800,
            fontSize: isPortrait ? 54 : 64,
            letterSpacing: "-0.03em",
            color: PM_COLORS.bg,
            textAlign: "center",
          }}
        >
          7–8h <span style={{ color: PM_COLORS.orange }}>Deep Sleep.</span>
        </div>

        {/* Minimalist HUD Card */}
        <div
          style={{
            width: "100%",
            backgroundColor: "#0A0A0A",
            border: "1px solid #262626",
            borderRadius: 20,
            padding: "28px 32px",
            boxShadow: SHADOWS.orangeGlow,
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontFamily: FONT_MONO, fontSize: 18, color: "#A3A3A3" }}>CONSISTENCY_INDEX</span>
            <span style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 34, color: PM_COLORS.orange }}>
              {pct}%
            </span>
          </div>

          <div style={{ width: "100%", height: 12, backgroundColor: "#171717", borderRadius: 999, overflow: "hidden" }}>
            <div
              style={{
                width: `${pct}%`,
                height: "100%",
                backgroundColor: PM_COLORS.orange,
                boxShadow: "0 0 18px rgba(249,115,22,0.85)",
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              height: 64,
              opacity: deepPop,
            }}
          >
            {Array.from({ length: 28 }).map((_, i) => {
              const h = 14 + Math.abs(Math.sin(frame * 0.16 + i * 0.5)) * 46;
              return (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: h,
                    borderRadius: 999,
                    backgroundColor: i % 4 === 0 ? PM_COLORS.bg : PM_COLORS.orange,
                    opacity: 0.85,
                  }}
                />
              );
            })}
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
          <div
            style={{
              border: `1.5px solid ${PM_COLORS.orange}`,
              backgroundColor: "rgba(249,115,22,0.14)",
              color: PM_COLORS.bg,
              borderRadius: 999,
              padding: "10px 24px",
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
              backgroundColor: "rgba(255,255,255,0.08)",
              color: PM_COLORS.bg,
              borderRadius: 999,
              padding: "10px 24px",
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
