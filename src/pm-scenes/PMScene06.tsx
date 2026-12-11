import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PM_COLORS, SHADOWS } from "../styles/tokens";
import { FONT_MONO, FONT_ORBITRON, FONT_SANS } from "../styles/fonts";
import { KineticText } from "../components/KineticText";
import { OrangeCore } from "../components/OrangeCore";
import { FilmAndGridOverlay } from "../components/FilmAndGridOverlay";
import beatTimings from "../data/beatTimings.json";

export const PMScene06: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isPortrait = height > width;
  const cues = beatTimings.scenes[5].cues;

  const cutFrame = Math.max(76, cues.rebuild - 6);
  const cutToOutro = frame >= cutFrame;
  const stackPop = spring({ frame: Math.max(0, frame - cues.stack), fps, config: { damping: 15, stiffness: 210 } });
  const outroPop = spring({ frame: Math.max(0, frame - cutFrame), fps, config: { damping: 14, stiffness: 230 } });

  // Magnetize 3 pillar cards toward center right before CTA flash
  const magnetize = interpolate(frame, [cutFrame - 10, cutFrame], [1, 0.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Diagonal specular sheen sweeping across the CTA button
  const sheenX = interpolate(frame, [cutFrame + 10, cutFrame + 36], [-120, 420], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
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
      <FilmAndGridOverlay dark={!cutToOutro} gridOpacity={0.07} />

      {/* Part A: 3D Unified Pillar Assembly + Circuit Traces */}
      {!cutToOutro && (
        <div
          style={{
            width: "100%",
            maxWidth: 1200,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
            zIndex: 2,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ backgroundColor: PM_COLORS.black, borderRadius: 999, padding: 10 }}>
              <OrangeCore size={44} rotationDeg={frame * 3} glow={false} />
            </div>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 20,
                color: PM_COLORS.bg,
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            >
              UNIFIED SYSTEM · 01 + 02 + 03
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: isPortrait ? "column" : "row",
              gap: 24,
              width: "100%",
              justifyContent: "center",
            }}
          >
            {pillars.map((p, idx) => {
              const pSpring = spring({
                frame: Math.max(0, frame - (cues.stack + idx * 5)),
                fps,
                config: { damping: 14, stiffness: 230 },
              });
              const slideX = interpolate(pSpring, [0, 1], [p.offset * 160, 0]) * magnetize;
              return (
                <div
                  key={p.num}
                  style={{
                    flex: 1,
                    backgroundColor: PM_COLORS.ink,
                    color: PM_COLORS.bg,
                    borderRadius: 24,
                    padding: "34px 26px",
                    textAlign: "center",
                    transform: `perspective(900px) translateZ(${(1 - pSpring) * -120}px) translateX(${slideX}px) scale(${0.86 + 0.14 * pSpring})`,
                    opacity: stackPop,
                    boxShadow: "0 24px 48px rgba(7,7,8,0.28)",
                  }}
                >
                  <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: PM_COLORS.orangeGlow, fontWeight: 700 }}>
                    PILLAR {p.num}
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontWeight: 800, fontSize: 40, margin: "8px 0" }}>
                    {p.title}
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 19, color: "#D4D4D4" }}>{p.desc}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Part B: Clean CTA Outro with Diagonal Specular Sheen */}
      {cutToOutro && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            transform: `scale(${0.92 + 0.08 * outroPop})`,
            opacity: outroPop,
            textAlign: "center",
            zIndex: 2,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <OrangeCore size={54} rotationDeg={frame * 2} />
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
            startFrame={cutFrame}
            stagger={1.1}
            fontSize={isPortrait ? 58 : 82}
            color={PM_COLORS.ink}
            highlightWord="rebuild"
            highlightColor={PM_COLORS.orange}
          />

          <div
            style={{
              position: "relative",
              backgroundColor: PM_COLORS.ink,
              color: PM_COLORS.bg,
              borderRadius: 999,
              padding: "18px 44px",
              fontFamily: FONT_SANS,
              fontWeight: 800,
              fontSize: 26,
              overflow: "hidden",
              boxShadow: "0 16px 34px rgba(7,7,8,0.18)",
            }}
          >
            <span>Save this blueprint ↗</span>
            <div
              style={{
                position: "absolute",
                top: -20,
                bottom: -20,
                left: sheenX,
                width: 48,
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)",
                transform: "skewX(-22deg)",
                pointerEvents: "none",
              }}
            />
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
