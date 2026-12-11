import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PM_COLORS } from "../styles/tokens";
import { FONT_MONO, FONT_ORBITRON, FONT_SANS } from "../styles/fonts";
import { OrangeCore } from "../components/OrangeCore";
import { BezierConduits } from "../components/BezierConduits";
import { FilmAndGridOverlay } from "../components/FilmAndGridOverlay";
import beatTimings from "../data/beatTimings.json";

export const PMScene03: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isPortrait = height > width;
  const s3 = beatTimings.scenes[2];
  const cues = s3.cues;

  const entryFlip = interpolate(frame, [0, 10], [-75, 0], { extrapolateRight: "clamp" });
  const camScale = interpolate(frame, [0, s3.durationFrames], [1.0, 1.04]);
  const collapseWires = interpolate(frame, [s3.durationFrames - 12, s3.durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pPop = spring({ frame: Math.max(0, frame - cues.protein), fps, config: { damping: 14, stiffness: 240 } });
  const fPop = spring({ frame: Math.max(0, frame - cues.fiber), fps, config: { damping: 14, stiffness: 240 } });
  const zPop = spring({ frame: Math.max(0, frame - cues.zinc), fps, config: { damping: 14, stiffness: 240 } });
  const wPop = spring({ frame: Math.max(0, frame - cues.water), fps, config: { damping: 14, stiffness: 240 } });

  const items = [
    { tag: "01 · KERATIN", title: "Daily Protein", sub: "Builds strong hair structure", pop: pPop, frameAt: cues.protein },
    { tag: "02 · GLUCOSE", title: "Millets & Fiber", sub: "Keeps skin calm & clear", pop: fPop, frameAt: cues.fiber },
    { tag: "03 · SCALP", title: "Healthy Fats + Zinc", sub: "Nourishes hair follicles", pop: zPop, frameAt: cues.zinc },
    { tag: "04 · FLUSH", title: "3 Liters Water", sub: "Hydrates cells daily", pop: wPop, frameAt: cues.water },
  ];

  const activeCount = [cues.protein, cues.fiber, cues.zinc, cues.water].filter((c) => frame >= c).length;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PM_COLORS.bg,
        justifyContent: "center",
        alignItems: "center",
        padding: isPortrait ? "80px 40px 250px" : "54px 86px 135px",
        overflow: "hidden",
      }}
    >
      <FilmAndGridOverlay dark={false} gridOpacity={0.07} />

      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 1320,
          display: "flex",
          flexDirection: isPortrait ? "column" : "row",
          gap: 44,
          alignItems: "stretch",
          zIndex: 2,
          transform: `perspective(1400px) rotateY(${entryFlip}deg) scale(${camScale})`,
        }}
      >
        {/* Real Animated Bezier Energy Conduits Connecting Hub -> Cards */}
        {!isPortrait && (
          <BezierConduits
            cueFrames={[cues.protein, cues.fiber, cues.zinc, cues.water]}
            collapse={collapseWires}
          />
        )}

        {/* Left Signal Orange Nutrition Hub */}
        <div
          style={{
            flex: isPortrait ? "none" : 0.9,
            backgroundColor: PM_COLORS.orange,
            borderRadius: 28,
            padding: "36px 34px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            color: PM_COLORS.bg,
            zIndex: 2,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span
              style={{
                backgroundColor: PM_COLORS.bg,
                color: PM_COLORS.orange,
                borderRadius: 999,
                padding: "7px 18px",
                fontFamily: FONT_ORBITRON,
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              ▶ PILLAR 01
            </span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 16 }}>INPUTS: {activeCount}/4</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 18, margin: "18px 0" }}>
            <div style={{ backgroundColor: PM_COLORS.black, borderRadius: 20, padding: 16 }}>
              <OrangeCore size={58} rotationDeg={frame * 2.5} glow={false} />
            </div>
            <span style={{ fontFamily: FONT_MONO, fontSize: 15, opacity: 0.92 }}>
              CONDUIT_BUS_04 →
            </span>
          </div>

          <div>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontWeight: 800,
                fontSize: isPortrait ? 46 : 54,
                lineHeight: 1.02,
                letterSpacing: "-0.03em",
              }}
            >
              Fix Your Daily Fuel.
            </div>
            <div style={{ fontFamily: FONT_SANS, fontWeight: 500, fontSize: 20, opacity: 0.92, marginTop: 10 }}>
              4 targeted nutrients routed to keratin, skin clarity &amp; hydration.
            </div>
          </div>
        </div>

        {/* Right 2x2 Dimensional Cards */}
        <div
          style={{
            flex: 1.4,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 20,
            zIndex: 6,
          }}
        >
          {items.map((item) => {
            const isActive = frame >= item.frameAt;
            return (
              <div
                key={item.tag}
                style={{
                  backgroundColor: isActive ? PM_COLORS.ink : PM_COLORS.surface,
                  color: isActive ? PM_COLORS.bg : PM_COLORS.ink,
                  border: `2px solid ${isActive ? PM_COLORS.orange : PM_COLORS.border}`,
                  borderRadius: 22,
                  padding: "28px 26px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 14,
                  transform: `perspective(900px) rotateY(${(1 - item.pop) * -14}deg) scale(${isActive ? 1.02 : 0.96})`,
                  boxShadow: isActive ? "0 18px 40px rgba(7,7,8,0.18)" : undefined,
                  opacity: 0.45 + 0.55 * item.pop,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      color: isActive ? PM_COLORS.orangeGlow : PM_COLORS.muted,
                      fontWeight: 700,
                    }}
                  >
                    {item.tag}
                  </span>
                  <span
                    style={{
                      backgroundColor: isActive ? PM_COLORS.orange : "transparent",
                      color: isActive ? PM_COLORS.bg : PM_COLORS.muted,
                      border: `1px solid ${isActive ? PM_COLORS.orange : PM_COLORS.border}`,
                      borderRadius: 999,
                      padding: "4px 12px",
                      fontFamily: FONT_MONO,
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    {isActive ? "ACTIVE" : "WAIT"}
                  </span>
                </div>
                <div>
                  <div style={{ fontFamily: FONT_SANS, fontWeight: 800, fontSize: 30, letterSpacing: "-0.02em" }}>
                    {item.title}
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 18, opacity: 0.78, marginTop: 6 }}>
                    {item.sub}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
