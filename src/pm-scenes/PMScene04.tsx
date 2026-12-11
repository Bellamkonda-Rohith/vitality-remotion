import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PM_COLORS } from "../styles/tokens";
import { FONT_MONO, FONT_SANS } from "../styles/fonts";
import { OrangeCore } from "../components/OrangeCore";
import beatTimings from "../data/beatTimings.json";

export const PMScene04: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isPortrait = height > width;
  const s4 = beatTimings.scenes[3];
  const cues = s4.cues;

  const entryScale = interpolate(frame, [0, 12], [0.88, 1], { extrapolateRight: "clamp" });
  const flattenToHorizon = interpolate(frame, [s4.durationFrames - 14, s4.durationFrames], [1, 0.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const wPop = spring({ frame: Math.max(0, frame - cues.weights), fps, config: { damping: 14, stiffness: 240 } });
  const kPop = spring({ frame: Math.max(0, frame - cues.walk), fps, config: { damping: 14, stiffness: 240 } });
  const rPop = spring({ frame: Math.max(0, frame - cues.rinse), fps, config: { damping: 14, stiffness: 240 } });

  const particles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        ring: i % 3,
        offset: (i / 24) * Math.PI * 2,
        speed: 0.04 + (i % 3) * 0.015,
        isOrange: i % 2 === 0,
      })),
    []
  );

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
      <div
        style={{
          display: "flex",
          flexDirection: isPortrait ? "column" : "row",
          alignItems: "center",
          justifyContent: "center",
          gap: isPortrait ? 34 : 72,
          width: "100%",
          maxWidth: 1280,
          transform: `scale(${entryScale})`,
        }}
      >
        {/* Dimensional 3D Perspective Circulatory Rings + Flowing Particles */}
        <div
          style={{
            position: "relative",
            width: isPortrait ? 380 : 480,
            height: isPortrait ? 260 : 380,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scaleY(${flattenToHorizon})`,
          }}
        >
          <svg
            width="460"
            height="360"
            viewBox="-230 -180 460 360"
            style={{
              overflow: "visible",
              transform: "perspective(900px) rotateX(52deg) rotateY(-12deg)",
            }}
          >
            {[82, 134, 188].map((r, idx) => (
              <circle
                key={r}
                cx="0"
                cy="0"
                r={r}
                fill="none"
                stroke={idx === 1 ? PM_COLORS.orange : "rgba(255,255,255,0.28)"}
                strokeWidth={idx === 1 ? 3 : 1.5}
                strokeDasharray={idx === 2 ? "8 8" : undefined}
                style={idx === 1 ? { filter: "drop-shadow(0 0 14px rgba(249,115,22,0.8))" } : undefined}
              />
            ))}

            {/* 24 Flowing Vascular Particles */}
            {particles.map((p, i) => {
              const r = p.ring === 0 ? 82 : p.ring === 1 ? 134 : 188;
              const theta = p.offset + frame * p.speed;
              const px = Math.cos(theta) * r;
              const py = Math.sin(theta) * r;
              return (
                <circle
                  key={i}
                  cx={px}
                  cy={py}
                  r={p.isOrange ? 4.5 : 3}
                  fill={p.isOrange ? PM_COLORS.orange : "#FFFFFF"}
                  opacity={0.9}
                />
              );
            })}
          </svg>
          <div style={{ position: "absolute" }}>
            <OrangeCore size={64} rotationDeg={frame * 2.5} />
          </div>
        </div>

        {/* Connected Telemetry Stack */}
        <div style={{ flex: 1, width: "100%", display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 18, color: PM_COLORS.orange, letterSpacing: "0.08em" }}>
            02 · CIRCULATION &amp; BLOOD FLOW
          </div>

          {metrics.map((m) => (
            <div
              key={m.code}
              style={{
                backgroundColor: "#0A0A0A",
                border: `1.5px solid ${m.pop > 0.5 ? PM_COLORS.orange : "#262626"}`,
                borderRadius: 18,
                padding: "20px 26px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 16,
                transform: `perspective(800px) rotateY(${(1 - m.pop) * 12}deg) translateX(${(1 - m.pop) * 28}px)`,
                opacity: 0.3 + 0.7 * m.pop,
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: PM_COLORS.orange }}>{m.code}</div>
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
                  backgroundColor: m.pop > 0.5 ? PM_COLORS.orange : "#404040",
                  boxShadow: m.pop > 0.5 ? "0 0 16px #F97316" : "none",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
