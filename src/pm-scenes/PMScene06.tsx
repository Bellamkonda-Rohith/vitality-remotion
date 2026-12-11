import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PM_COLORS, SHADOWS } from "../styles/tokens";
import { FONT_MONO, FONT_ORBITRON, FONT_SANS } from "../styles/fonts";
import { KineticText } from "../components/KineticText";
import { OrangeCore } from "../components/OrangeCore";
import beatTimings from "../data/beatTimings.json";

export const PMScene06: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isPortrait = height > width;
  const cues = beatTimings.scenes[5].cues;

  const cutToOutro = frame >= Math.max(76, cues.rebuild - 6);
  const stackPop = spring({ frame: Math.max(0, frame - cues.stack), fps, config: { damping: 16, stiffness: 200 } });
  const outroPop = spring({
    frame: Math.max(0, frame - Math.max(76, cues.rebuild - 6)),
    fps,
    config: { damping: 14, stiffness: 220 },
  });

  const pillars = [
    { num: "01", title: "FUEL", desc: "Protein · Fiber · 3L Water", offset: -1 },
    { num: "02", title: "FLOW", desc: "3x Weights · 30m Walk", offset: 0 },
    { num: "03", title: "REPAIR", desc: "7–8h Deep Sleep", offset: 1 },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: cutToOutro ? PM_COLORS.bg : PM_COLORS.orange,
        justifyContent: "center",
        alignItems: "center",
        padding: isPortrait ? "86px 40px 250px" : "54px 86px 135px",
        overflow: "hidden",
      }}
    >
      {/* Part A: Unified 3-Pillar Assembly Around the Orange Core */}
      {!cutToOutro && (
        <div
          style={{
            width: "100%",
            maxWidth: 1180,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ backgroundColor: PM_COLORS.black, borderRadius: 999, padding: 10 }}>
              <OrangeCore size={42} rotationDeg={frame * 3} glow={false} />
            </div>
            <span style={{ fontFamily: FONT_MONO, fontSize: 20, color: PM_COLORS.bg, fontWeight: 700, letterSpacing: "0.08em" }}>
              UNIFIED SYSTEM · 01 + 02 + 03
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: isPortrait ? "column" : "row",
              gap: 22,
              width: "100%",
              justifyContent: "center",
            }}
          >
            {pillars.map((p, idx) => {
              const pSpring = spring({
                frame: Math.max(0, frame - (cues.stack + idx * 6)),
                fps,
                config: { damping: 14, stiffness: 220 },
              });
              const slideX = interpolate(pSpring, [0, 1], [p.offset * 140, 0]);
              return (
                <div
                  key={p.num}
                  style={{
                    flex: 1,
                    backgroundColor: PM_COLORS.ink,
                    color: PM_COLORS.bg,
                    borderRadius: 24,
                    padding: "32px 26px",
                    textAlign: "center",
                    transform: `translateX(${slideX}px) scale(${0.86 + 0.14 * pSpring})`,
                    opacity: stackPop,
                  }}
                >
                  <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: PM_COLORS.orange, fontWeight: 700 }}>
                    PILLAR {p.num}
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontWeight: 800, fontSize: 38, margin: "8px 0" }}>
                    {p.title}
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 19, color: "#D4D4D4" }}>{p.desc}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Part B: Clean, High-Contrast CTA */}
      {cutToOutro && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            transform: `scale(${0.9 + 0.1 * outroPop})`,
            opacity: outroPop,
            textAlign: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <OrangeCore size={52} rotationDeg={frame * 2} />
            <div
              style={{
                backgroundColor: PM_COLORS.orange,
                color: PM_COLORS.bg,
                borderRadius: 999,
                padding: "10px 26px",
                fontFamily: FONT_ORBITRON,
                fontWeight: 900,
                fontSize: 22,
                boxShadow: SHADOWS.orangeGlow,
              }}
            >
              ▶ SYSTEM PRO
            </div>
          </div>

          <KineticText
            text="Your turn to rebuild."
            startFrame={Math.max(76, cues.rebuild - 6)}
            stagger={1.2}
            fontSize={isPortrait ? 58 : 78}
            color={PM_COLORS.ink}
            highlightWord="rebuild"
            highlightColor={PM_COLORS.orange}
          />

          <div
            style={{
              backgroundColor: PM_COLORS.ink,
              color: PM_COLORS.bg,
              borderRadius: 999,
              padding: "18px 42px",
              fontFamily: FONT_SANS,
              fontWeight: 800,
              fontSize: 26,
            }}
          >
            Save this blueprint ↗
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
