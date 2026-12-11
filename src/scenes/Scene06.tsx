import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, SHADOWS } from "../styles/tokens";
import { fontSans, fontSerif } from "../styles/fonts";
import { VitalityOrb } from "../components/VitalityOrb";
import { GrainOverlay } from "../components/GrainOverlay";
import beatTimings from "../data/beatTimings.json";

export const Scene06: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isPortrait = height > width;
  const cues = beatTimings.scenes[5].cues;

  const cutToLight = frame >= Math.max(85, cues.rebuild - 6);
  const stackPop = spring({ frame: Math.max(0, frame - cues.stack), fps, config: { damping: 18, stiffness: 180 } });
  const outroPop = spring({
    frame: Math.max(0, frame - Math.max(85, cues.rebuild - 6)),
    fps,
    config: { damping: 16, stiffness: 200 },
  });

  // Deterministic 140-point 3D Fibonacci sphere for Aryan's point-cloud finale
  const points = useMemo(() => {
    const count = 140;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return Array.from({ length: count }, (_, i) => {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      return { x: Math.cos(theta) * r, y, z: Math.sin(theta) * r, i };
    });
  }, []);

  const rot = frame * 0.035;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: cutToLight ? COLORS.lightCanvas : COLORS.darkCanvas,
        justifyContent: "center",
        alignItems: "center",
        padding: isPortrait ? "90px 48px 260px" : "60px 100px 140px",
      }}
    >
      {/* Part A: Pitch-Black 3D Particle Point-Cloud Sphere + 3 Glass Summary Cards */}
      {!cutToLight && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 36,
            width: "100%",
            maxWidth: 1100,
          }}
        >
          {/* 3D Point-Cloud Sphere */}
          <svg width="320" height="320" viewBox="-160 -160 320 320">
            {points.map((p) => {
              const rx = p.x * Math.cos(rot) - p.z * Math.sin(rot);
              const rz = p.x * Math.sin(rot) + p.z * Math.cos(rot);
              const scale = 120 / (2.2 - rz * 0.5);
              const sx = rx * scale;
              const sy = p.y * scale;
              const op = interpolate(rz, [-1, 1], [0.22, 1]);
              return (
                <circle
                  key={p.i}
                  cx={sx}
                  cy={sy}
                  r={rz > 0 ? 2.8 : 1.7}
                  fill={p.i % 4 === 0 ? "#FFFFFF" : COLORS.primaryBlue}
                  opacity={op}
                />
              );
            })}
          </svg>

          {/* 3 Floating Dark-Glass Summary Cards */}
          <div
            style={{
              display: "flex",
              gap: 20,
              flexWrap: "wrap",
              justifyContent: "center",
              opacity: stackPop,
              transform: `translateY(${(1 - stackPop) * 26}px)`,
            }}
          >
            {[
              { num: "01", title: "Fuel", desc: "Protein · Fiber · 3L Water" },
              { num: "02", title: "Flow", desc: "3x Weights · 30m Walk" },
              { num: "03", title: "Repair", desc: "7–8h Deep Sleep" },
            ].map((c) => (
              <div
                key={c.num}
                style={{
                  backgroundColor: COLORS.darkCard,
                  border: "1px solid rgba(96, 165, 250, 0.35)",
                  borderRadius: 20,
                  padding: "20px 28px",
                  minWidth: isPortrait ? 260 : 280,
                  textAlign: "center",
                  fontFamily: fontSans,
                  boxShadow: SHADOWS.blueGlow,
                }}
              >
                <div style={{ fontWeight: 800, fontSize: 16, color: "#60A5FA" }}>{c.num}</div>
                <div style={{ fontWeight: 800, fontSize: 28, color: COLORS.white, margin: "4px 0" }}>{c.title}</div>
                <div style={{ fontWeight: 500, fontSize: 18, color: "#CBD5E1" }}>{c.desc}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Part B: Clean Flash-Cut Back to Off-White + Glossy Vitality Orb Outro */}
      {cutToLight && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            transform: `scale(${0.88 + 0.12 * outroPop})`,
            opacity: outroPop,
          }}
        >
          <VitalityOrb size={isPortrait ? 200 : 220} glow />

          <div
            style={{
              fontFamily: fontSans,
              fontWeight: 800,
              fontSize: isPortrait ? 58 : 68,
              letterSpacing: "-0.03em",
              color: COLORS.ink,
              textAlign: "center",
            }}
          >
            Your turn to{" "}
            <span style={{ fontFamily: fontSerif, fontStyle: "italic", color: COLORS.primaryBlue }}>
              rebuild
            </span>
          </div>

          <div
            style={{
              backgroundColor: COLORS.primaryBlue,
              color: COLORS.white,
              borderRadius: 999,
              padding: "16px 38px",
              fontFamily: fontSans,
              fontWeight: 700,
              fontSize: 26,
              boxShadow: SHADOWS.card,
            }}
          >
            Save this blueprint · Start today
          </div>
        </div>
      )}

      {cutToLight && <GrainOverlay opacity={0.04} />}
    </AbsoluteFill>
  );
};
