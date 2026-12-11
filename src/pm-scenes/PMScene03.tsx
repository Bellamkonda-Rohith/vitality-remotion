import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PM_COLORS } from "../styles/tokens";
import { FONT_MONO, FONT_ORBITRON, FONT_SANS } from "../styles/fonts";
import { OrangeCore } from "../components/OrangeCore";
import beatTimings from "../data/beatTimings.json";

export const PMScene03: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isPortrait = height > width;
  const s3 = beatTimings.scenes[2];
  const cues = s3.cues;

  const entryX = interpolate(frame, [0, 14], [140, 0], { extrapolateRight: "clamp" });
  const exitScale = interpolate(frame, [s3.durationFrames - 10, s3.durationFrames], [1, 1.12], {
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

  // Animated Bezier path draw-on connecting Hub -> 4 Nutrition Cards
  const activeCount = [cues.protein, cues.fiber, cues.zinc, cues.water].filter((c) => frame >= c).length;
  const pathDraw = interpolate(frame, [cues.protein - 6, cues.water + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PM_COLORS.bg,
        justifyContent: "center",
        alignItems: "center",
        padding: isPortrait ? "80px 40px 250px" : "54px 86px 135px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 1320,
          display: "flex",
          flexDirection: isPortrait ? "column" : "row",
          gap: 28,
          alignItems: "stretch",
          transform: `translateX(${entryX}px) scale(${exitScale})`,
        }}
      >
        {/* Art-Directed Orange Nutrition Hub + Animated Bezier Flow Connectors */}
        <div
          style={{
            flex: isPortrait ? "none" : 0.95,
            backgroundColor: PM_COLORS.orange,
            borderRadius: 28,
            padding: "36px 34px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            color: PM_COLORS.bg,
            position: "relative",
            overflow: "hidden",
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
            <span style={{ fontFamily: FONT_MONO, fontSize: 16 }}>
              INPUTS: {activeCount}/4
            </span>
          </div>

          {/* Concept-to-Card Animated Flow Diagram */}
          <div style={{ display: "flex", alignItems: "center", gap: 20, margin: "18px 0" }}>
            <div style={{ backgroundColor: PM_COLORS.black, borderRadius: 20, padding: 14 }}>
              <OrangeCore size={56} rotationDeg={frame * 2.5} glow={false} />
            </div>
            <svg width="220" height="90" viewBox="0 0 220 90" style={{ overflow: "visible" }}>
              {[-30, -10, 10, 30].map((dy, i) => (
                <path
                  key={i}
                  d={`M 0 45 C 80 45, 130 ${45 + dy}, 220 ${45 + dy * 1.4}`}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth={i < activeCount ? 3 : 1.5}
                  strokeDasharray="240"
                  strokeDashoffset={240 * (1 - pathDraw)}
                  opacity={i < activeCount ? 0.95 : 0.35}
                />
              ))}
            </svg>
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

        {/* 2x2 Dimensional Perspective Cards */}
        <div
          style={{
            flex: 1.35,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 18,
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
                  transform: `perspective(900px) rotateY(${(1 - item.pop) * -14}deg) scale(${0.92 + 0.08 * item.pop})`,
                  opacity: 0.4 + 0.6 * item.pop,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      color: isActive ? PM_COLORS.orange : PM_COLORS.muted,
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
                    {isActive ? "ROUTED" : "WAIT"}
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
