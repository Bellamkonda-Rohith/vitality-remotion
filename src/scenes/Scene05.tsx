import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, SHADOWS } from "../styles/tokens";
import { fontSans, fontSerif } from "../styles/fonts";
import beatTimings from "../data/beatTimings.json";

export const Scene05: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isPortrait = height > width;
  const cues = beatTimings.scenes[4].cues;

  const pct = Math.round(
    interpolate(frame, [0, cues.repairs, cues.hair + 20], [37, 88, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const sleepPop = spring({ frame: Math.max(0, frame - cues.deepRest), fps, config: { damping: 18, stiffness: 190 } });
  const repairPop = spring({ frame: Math.max(0, frame - cues.repairs), fps, config: { damping: 16, stiffness: 210 } });
  const hairPop = spring({ frame: Math.max(0, frame - cues.hair), fps, config: { damping: 16, stiffness: 210 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.darkCanvas,
        justifyContent: "center",
        alignItems: "center",
        padding: isPortrait ? "90px 48px 260px" : "60px 100px 140px",
      }}
    >
      {/* Subtle Dark Dot-Grid */}
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(rgba(148, 163, 184, 0.22) 1.2px, transparent 1.2px)",
          backgroundSize: "34px 34px",
          opacity: 0.55,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          width: "100%",
          maxWidth: 960,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 32,
          zIndex: 1,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(46, 91, 255, 0.16)",
            border: `1px solid ${COLORS.primaryBlue}`,
            color: "#93C5FD",
            borderRadius: 999,
            padding: "8px 24px",
            fontFamily: fontSans,
            fontWeight: 800,
            fontSize: 20,
            letterSpacing: "0.08em",
          }}
        >
          03 · REPAIR &amp; CONSISTENCY
        </div>

        <div
          style={{
            fontFamily: fontSans,
            fontWeight: 700,
            fontSize: isPortrait ? 52 : 60,
            color: COLORS.white,
            textAlign: "center",
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
          }}
        >
          7–8h{" "}
          <span style={{ fontFamily: fontSerif, fontStyle: "italic", color: "#60A5FA" }}>
            Deep Sleep
          </span>
        </div>

        {/* Dark-Mode Glass Progress Card */}
        <div
          style={{
            width: "100%",
            backgroundColor: COLORS.darkCard,
            border: "1px solid rgba(148, 163, 184, 0.25)",
            borderRadius: 24,
            padding: "30px 36px",
            boxShadow: SHADOWS.blueGlow,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontFamily: fontSans, fontWeight: 600, fontSize: 24, color: "#CBD5E1" }}>
              Daily Consistency
            </span>
            <span style={{ fontFamily: fontSans, fontWeight: 800, fontSize: 38, color: COLORS.white }}>
              {pct}%
            </span>
          </div>

          <div
            style={{
              width: "100%",
              height: 18,
              borderRadius: 999,
              backgroundColor: "rgba(255,255,255,0.1)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${pct}%`,
                height: "100%",
                borderRadius: 999,
                background: `linear-gradient(90deg, ${COLORS.primaryBlue}, #60A5FA)`,
                boxShadow: "0 0 24px rgba(46, 91, 255, 0.85)",
              }}
            />
          </div>

          {/* Animated Sleep / Repair Waveform Bars */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
              height: 76,
              marginTop: 8,
              opacity: sleepPop,
            }}
          >
            {Array.from({ length: 24 }).map((_, i) => {
              const h = 18 + Math.abs(Math.sin(frame * 0.14 + i * 0.55)) * 54;
              return (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: h,
                    borderRadius: 999,
                    backgroundColor: i % 3 === 0 ? "#60A5FA" : COLORS.primaryBlue,
                    opacity: 0.75,
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Nightly Repair Outcome Pills */}
        <div style={{ display: "flex", gap: 18, flexWrap: "wrap", justifyContent: "center" }}>
          <div
            style={{
              backgroundColor: "rgba(16, 185, 129, 0.15)",
              border: "1px solid #10B981",
              color: "#6EE7B7",
              borderRadius: 999,
              padding: "12px 26px",
              fontFamily: fontSans,
              fontWeight: 700,
              fontSize: 22,
              opacity: repairPop,
              transform: `scale(${0.85 + 0.15 * repairPop})`,
            }}
          >
            ✓ Collagen &amp; Skin Repair
          </div>
          <div
            style={{
              backgroundColor: "rgba(46, 91, 255, 0.2)",
              border: `1px solid ${COLORS.primaryBlue}`,
              color: "#93C5FD",
              borderRadius: 999,
              padding: "12px 26px",
              fontFamily: fontSans,
              fontWeight: 700,
              fontSize: 22,
              opacity: hairPop,
              transform: `scale(${0.85 + 0.15 * hairPop})`,
            }}
          >
            ✓ Stronger Hair Follicles
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
