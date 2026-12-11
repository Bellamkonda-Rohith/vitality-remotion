import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PM_COLORS } from "../styles/tokens";
import { FONT_MONO, FONT_ORBITRON, FONT_SANS } from "../styles/fonts";
import beatTimings from "../data/beatTimings.json";

export const PMScene03: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isPortrait = height > width;
  const cues = beatTimings.scenes[2].cues;

  const cardEnter = spring({ frame, fps, config: { damping: 18, stiffness: 180 } });
  const pPop = spring({ frame: Math.max(0, frame - cues.protein), fps, config: { damping: 16, stiffness: 220 } });
  const fPop = spring({ frame: Math.max(0, frame - cues.fiber), fps, config: { damping: 16, stiffness: 220 } });
  const zPop = spring({ frame: Math.max(0, frame - cues.zinc), fps, config: { damping: 16, stiffness: 220 } });
  const wPop = spring({ frame: Math.max(0, frame - cues.water), fps, config: { damping: 16, stiffness: 220 } });

  const items = [
    { tag: "01 · KERATIN", title: "Daily Protein", sub: "Builds strong hair structure", pop: pPop, frameAt: cues.protein },
    { tag: "02 · GLUCOSE", title: "Millets & Fiber", sub: "Keeps skin calm & clear", pop: fPop, frameAt: cues.fiber },
    { tag: "03 · SCALP", title: "Healthy Fats + Zinc", sub: "Nourishes hair follicles", pop: zPop, frameAt: cues.zinc },
    { tag: "04 · FLUSH", title: "3 Liters Water", sub: "Hydrates cells daily", pop: wPop, frameAt: cues.water },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PM_COLORS.bg,
        justifyContent: "center",
        alignItems: "center",
        padding: isPortrait ? "86px 40px 250px" : "54px 80px 135px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 1180,
          display: "flex",
          flexDirection: isPortrait ? "column" : "row",
          gap: 22,
          alignItems: "stretch",
        }}
      >
        {/* Prompt-Motion Hero Orange Pillar Card */}
        <div
          style={{
            flex: isPortrait ? "none" : 0.9,
            backgroundColor: PM_COLORS.orange,
            borderRadius: 28,
            padding: isPortrait ? "30px 28px" : "38px 34px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            color: PM_COLORS.bg,
            transform: `scale(${0.94 + 0.06 * cardEnter})`,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span
              style={{
                backgroundColor: PM_COLORS.bg,
                color: PM_COLORS.orange,
                borderRadius: 999,
                padding: "6px 16px",
                fontFamily: FONT_ORBITRON,
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              ▶ PILLAR 01
            </span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 16, opacity: 0.9 }}>FUEL.MASONRY</span>
          </div>

          <div style={{ marginTop: isPortrait ? 18 : 0 }}>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontWeight: 800,
                fontSize: isPortrait ? 48 : 56,
                lineHeight: 1.04,
                letterSpacing: "-0.03em",
              }}
            >
              Fix Your Daily Fuel.
            </div>
            <div style={{ fontFamily: FONT_SANS, fontWeight: 500, fontSize: 21, opacity: 0.92, marginTop: 10 }}>
              4 nutrition inputs synced to skin, hair &amp; lean muscle.
            </div>
          </div>
        </div>

        {/* Swiss Masonry 2x2 Grid of Fuel Cards */}
        <div
          style={{
            flex: 1.3,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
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
                  border: `1.5px solid ${isActive ? PM_COLORS.ink : PM_COLORS.border}`,
                  borderRadius: 20,
                  padding: isPortrait ? "22px 20px" : "26px 24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 12,
                  transform: `scale(${0.92 + 0.08 * item.pop})`,
                  opacity: 0.45 + 0.55 * item.pop,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 14,
                      color: isActive ? PM_COLORS.orange : PM_COLORS.muted,
                      fontWeight: 700,
                    }}
                  >
                    {item.tag}
                  </span>
                  <span
                    style={{
                      border: `1px solid ${isActive ? "rgba(255,255,255,0.25)" : PM_COLORS.border}`,
                      borderRadius: 999,
                      padding: "3px 10px",
                      fontFamily: FONT_MONO,
                      fontSize: 12,
                    }}
                  >
                    {isActive ? "ACTIVE" : "QUEUE"}
                  </span>
                </div>
                <div>
                  <div style={{ fontFamily: FONT_SANS, fontWeight: 800, fontSize: isPortrait ? 26 : 28, letterSpacing: "-0.02em" }}>
                    {item.title}
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 17, opacity: 0.78, marginTop: 4 }}>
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
