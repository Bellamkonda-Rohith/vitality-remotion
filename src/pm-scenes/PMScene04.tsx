import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PM_COLORS } from "../styles/tokens";
import { FONT_MONO, FONT_SANS } from "../styles/fonts";
import { GyroCirculation3D } from "../components/GyroCirculation3D";
import { FilmAndGridOverlay } from "../components/FilmAndGridOverlay";
import beatTimings from "../data/beatTimings.json";

export const PMScene04: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isPortrait = height > width;
  const s4 = beatTimings.scenes[3];
  const cues = s4.cues;

  const camScale = interpolate(frame, [0, s4.durationFrames], [0.98, 1.04]);
  const flatten = interpolate(frame, [s4.durationFrames - 14, s4.durationFrames], [1, 0.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const wPop = spring({ frame: Math.max(0, frame - cues.weights), fps, config: { damping: 14, stiffness: 240 } });
  const kPop = spring({ frame: Math.max(0, frame - cues.walk), fps, config: { damping: 14, stiffness: 240 } });
  const rPop = spring({ frame: Math.max(0, frame - cues.rinse), fps, config: { damping: 14, stiffness: 240 } });

  const activeHabits = [cues.weights, cues.walk, cues.rinse].filter((c) => frame >= c).length;
  const speedBoost = 1 + activeHabits * 0.42;

  const metrics = [
    { code: "FLOW_01", label: "3x / wk Resistance", sub: "Lean muscle & hormone drive", pop: wPop, frameAt: cues.weights },
    { code: "FLOW_02", label: "30m Brisk Walk", sub: "Oxygen & scalp blood flow", pop: kPop, frameAt: cues.walk },
    { code: "FLOW_03", label: "Post-Sweat Rinse", sub: "Clear pores after training", pop: rPop, frameAt: cues.rinse },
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
      <FilmAndGridOverlay dark gridOpacity={0.07} />

      <div
        style={{
          display: "flex",
          flexDirection: isPortrait ? "column" : "row",
          alignItems: "center",
          justifyContent: "center",
          gap: isPortrait ? 34 : 72,
          width: "100%",
          maxWidth: 1320,
          zIndex: 2,
          transform: `scale(${camScale})`,
        }}
      >
        <GyroCirculation3D speedBoost={speedBoost} flatten={flatten} />

        <div style={{ flex: 1, width: "100%", display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 18, color: PM_COLORS.orange, letterSpacing: "0.08em" }}>
            02 · CIRCULATION &amp; BLOOD FLOW
          </div>

          {metrics.map((m) => {
            const isActive = frame >= m.frameAt;
            return (
              <div
                key={m.code}
                style={{
                  backgroundColor: isActive ? "rgba(255, 107, 0, 0.08)" : "rgba(18, 18, 20, 0.85)",
                  border: `1.5px solid ${isActive ? PM_COLORS.orange : "#262626"}`,
                  borderRadius: 18,
                  padding: "20px 26px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 16,
                  transform: `perspective(800px) rotateY(${(1 - m.pop) * 12}deg) translateX(${(1 - m.pop) * 28}px)`,
                  opacity: 0.35 + 0.65 * m.pop,
                }}
              >
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: PM_COLORS.orangeGlow }}>{m.code}</div>
                  <div style={{ fontFamily: FONT_SANS, fontWeight: 800, fontSize: 28, color: PM_COLORS.bg }}>
                    {m.label}
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 17, color: "#A3A3A3" }}>{m.sub}</div>
                </div>
                <div
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 999,
                    backgroundColor: isActive ? PM_COLORS.orange : "#404040",
                    boxShadow: isActive ? "0 0 18px #FF6B00" : "none",
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
