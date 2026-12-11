import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PM_COLORS } from "../styles/tokens";
import { FONT_MONO, FONT_SANS } from "../styles/fonts";
import { FilmAndGridOverlay } from "../components/FilmAndGridOverlay";
import beatTimings from "../data/beatTimings.json";

export const PMScene05: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isPortrait = height > width;
  const s5 = beatTimings.scenes[4];
  const cues = s5.cues;

  const camScale = interpolate(frame, [0, s5.durationFrames], [1.0, 1.05]);
  const pct = Math.round(
    interpolate(frame, [0, cues.repairs, cues.hair + 18], [52, 90, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const dawnProgress = interpolate(frame, [0, s5.durationFrames - 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Final flood upward into Signal Orange for Scene 6
  const floodOrange = interpolate(frame, [s5.durationFrames - 12, s5.durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const deepPop = spring({ frame: Math.max(0, frame - cues.deepRest), fps, config: { damping: 18, stiffness: 190 } });
  const repairPop = spring({ frame: Math.max(0, frame - cues.repairs), fps, config: { damping: 15, stiffness: 220 } });
  const hairPop = spring({ frame: Math.max(0, frame - cues.hair), fps, config: { damping: 15, stiffness: 220 } });

  const dust = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        x: (i * 137) % 100,
        y: (i * 73) % 100,
        speed: 0.12 + (i % 4) * 0.06,
        size: 2 + (i % 3),
      })),
    []
  );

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
      <FilmAndGridOverlay dark gridOpacity={0.07} />

      {/* Drifting Dust / Star Particles */}
      <AbsoluteFill style={{ pointerEvents: "none", zIndex: 1 }}>
        {dust.map((d, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${d.x}%`,
              top: `${(d.y - frame * d.speed + 100) % 100}%`,
              width: d.size,
              height: d.size,
              borderRadius: 999,
              backgroundColor: i % 3 === 0 ? PM_COLORS.orangeGlow : "#FFFFFF",
              opacity: 0.35,
            }}
          />
        ))}
      </AbsoluteFill>

      {/* Night-to-Dawn Volumetric Orange Horizon Bloom */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 95% 60% at 50% ${110 - dawnProgress * 30}%, rgba(255, 107, 0, ${0.22 + dawnProgress * 0.42}) 0%, rgba(255, 138, 61, ${0.1 + dawnProgress * 0.16}) 45%, transparent 80%)`,
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      <div
        style={{
          width: "100%",
          maxWidth: 1040,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
          zIndex: 2,
          transform: `scale(${camScale})`,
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
          <span style={{ color: PM_COLORS.orangeGlow }}>
            {dawnProgress < 0.5 ? "● DEEP SLEEP" : "☀ DAWN REBUILD"}
          </span>
        </div>

        <div
          style={{
            fontFamily: FONT_SANS,
            fontWeight: 800,
            fontSize: isPortrait ? 54 : 70,
            letterSpacing: "-0.03em",
            color: PM_COLORS.bg,
            textAlign: "center",
          }}
        >
          7–8h <span style={{ color: PM_COLORS.orangeGlow }}>Deep Sleep.</span>
        </div>

        {/* Cellular-Repair Equalizer & Progress Card */}
        <div
          style={{
            width: "100%",
            backgroundColor: "rgba(7, 7, 8, 0.86)",
            border: "1px solid rgba(255, 107, 0, 0.42)",
            borderRadius: 22,
            padding: "30px 36px",
            boxShadow: "0 0 60px rgba(255, 107, 0, 0.3)",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontFamily: FONT_MONO, fontSize: 18, color: "#D4D4D4" }}>RECOVERY_INDEX</span>
            <span style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 40, color: PM_COLORS.orangeGlow }}>
              {pct}%
            </span>
          </div>

          <div style={{ width: "100%", height: 14, backgroundColor: "#171717", borderRadius: 999, overflow: "hidden" }}>
            <div
              style={{
                width: `${pct}%`,
                height: "100%",
                background: "linear-gradient(90deg, #EA580C, #FF6B00, #FDBA74)",
                boxShadow: "0 0 22px rgba(255, 107, 0, 0.85)",
              }}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 7, height: 72, opacity: deepPop }}>
            {Array.from({ length: 32 }).map((_, i) => {
              const boost = frame >= cues.repairs ? 1.25 : 0.9;
              const h = (14 + Math.abs(Math.sin(frame * 0.18 + i * 0.48)) * 50) * boost;
              return (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: Math.min(72, h),
                    borderRadius: 999,
                    backgroundColor: i % 4 === 0 ? PM_COLORS.bg : PM_COLORS.orange,
                    opacity: 0.9,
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
              backgroundColor: "rgba(255, 107, 0, 0.18)",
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

      {/* Flood Canvas to Signal Orange for Scene 6 */}
      <AbsoluteFill
        style={{
          backgroundColor: PM_COLORS.orange,
          opacity: floodOrange,
          pointerEvents: "none",
          zIndex: 10,
        }}
      />
    </AbsoluteFill>
  );
};
