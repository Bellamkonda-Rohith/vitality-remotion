import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PM_COLORS } from "../styles/tokens";
import { FONT_MONO, FONT_SANS } from "../styles/fonts";
import beatTimings from "../data/beatTimings.json";

export const PMScene04: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isPortrait = height > width;
  const cues = beatTimings.scenes[3].cues;

  const wPop = spring({ frame: Math.max(0, frame - cues.weights), fps, config: { damping: 16, stiffness: 220 } });
  const kPop = spring({ frame: Math.max(0, frame - cues.walk), fps, config: { damping: 16, stiffness: 220 } });
  const rPop = spring({ frame: Math.max(0, frame - cues.rinse), fps, config: { damping: 16, stiffness: 220 } });

  const irisScale = 1 + Math.sin(frame * 0.14) * 0.05;
  const ringRot = interpolate(frame, [0, 300], [0, 45]);

  const metrics = [
    { code: "FLOW_01", label: "3x / wk Resistance", sub: "Lean muscle & hormone drive", pop: wPop },
    { code: "FLOW_02", label: "30m Brisk Walk", sub: "Oxygen & scalp blood flow", pop: kPop },
    { code: "FLOW_03", label: "Post-Sweat Rinse", sub: "Clear pores after training", pop: rPop },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PM_COLORS.black,
        justifyContent: "center",
        alignItems: "center",
        padding: isPortrait ? "86px 44px 250px" : "54px 90px 135px",
        overflow: "hidden",
      }}
    >
      {/* @monokern-style Concentric Neon Iris Rings */}
      <div
        style={{
          display: "flex",
          flexDirection: isPortrait ? "column" : "row",
          alignItems: "center",
          justifyContent: "center",
          gap: isPortrait ? 34 : 68,
          width: "100%",
          maxWidth: 1180,
        }}
      >
        <div
          style={{
            position: "relative",
            width: isPortrait ? 340 : 380,
            height: isPortrait ? 240 : 280,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${irisScale})`,
          }}
        >
          <svg width="380" height="260" viewBox="-190 -130 380 260" style={{ overflow: "visible" }}>
            {[1, 2, 3, 4, 5].map((ring) => {
              const rx = 50 + ring * 26;
              const ry = 26 + ring * 15;
              const stroke =
                ring === 2 ? PM_COLORS.orange : ring === 4 ? "#38BDF8" : "rgba(255,255,255,0.28)";
              return (
                <ellipse
                  key={ring}
                  cx="0"
                  cy="0"
                  rx={rx}
                  ry={ry}
                  fill="none"
                  stroke={stroke}
                  strokeWidth={ring === 2 ? 3 : 1.5}
                  transform={`rotate(${(ring % 2 === 0 ? 1 : -1) * ringRot * 0.25})`}
                  style={ring === 2 ? { filter: "drop-shadow(0 0 12px rgba(249,115,22,0.8))" } : undefined}
                />
              );
            })}
            <circle cx="0" cy="0" r="24" fill={PM_COLORS.orange} opacity="0.9" />
            <circle cx="0" cy="0" r="10" fill={PM_COLORS.black} />
          </svg>
        </div>

        <div style={{ flex: 1, width: "100%", display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 18, color: PM_COLORS.orange, letterSpacing: "0.08em" }}>
            02 · BLOOD FLOW TELEMETRY
          </div>

          {metrics.map((m) => (
            <div
              key={m.code}
              style={{
                backgroundColor: "#0A0A0A",
                border: `1.5px solid ${m.pop > 0.5 ? PM_COLORS.orange : "#262626"}`,
                borderRadius: 16,
                padding: "18px 22px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 16,
                transform: `translateX(${(1 - m.pop) * 28}px)`,
                opacity: 0.3 + 0.7 * m.pop,
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: PM_COLORS.orange }}>{m.code}</div>
                <div style={{ fontFamily: FONT_SANS, fontWeight: 800, fontSize: 26, color: PM_COLORS.bg }}>
                  {m.label}
                </div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 16, color: "#A3A3A3" }}>{m.sub}</div>
              </div>
              <div
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 999,
                  backgroundColor: m.pop > 0.5 ? PM_COLORS.orange : "#404040",
                  boxShadow: m.pop > 0.5 ? "0 0 14px #F97316" : "none",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
