import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PM_COLORS, SHADOWS } from "../styles/tokens";
import { FONT_MONO, FONT_ORBITRON, FONT_SANS } from "../styles/fonts";
import { KineticText } from "../components/KineticText";
import { OrangeCore } from "../components/OrangeCore";
import beatTimings from "../data/beatTimings.json";

export const PMScene01: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isPortrait = height > width;
  const s1 = beatTimings.scenes[0];
  const cues = s1.cues;

  const isLightCut = frame >= cues.skin;
  const flashPop = spring({ frame: Math.max(0, frame - cues.creams), fps, config: { damping: 12, stiffness: 280 } });
  const skinPop = spring({ frame: Math.max(0, frame - cues.skin), fps, config: { damping: 16, stiffness: 200 } });
  const insidePop = spring({ frame: Math.max(0, frame - cues.inside), fps, config: { damping: 16, stiffness: 220 } });

  // Continuous exit slide LEFT in final 12 frames to hand off to Scene 2
  const exitX = interpolate(frame, [s1.durationFrames - 12, s1.durationFrames], [0, -140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitOpacity = interpolate(frame, [s1.durationFrames - 8, s1.durationFrames], [1, 0.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 16 converging geometric opening fragments
  const fragments = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => {
        const angle = (i / 16) * Math.PI * 2;
        return {
          startX: Math.cos(angle) * 760,
          startY: Math.sin(angle) * 440,
          size: 12 + (i % 4) * 8,
          rot: i * 35,
          isOrange: i % 3 === 0,
        };
      }),
    []
  );

  const secStr = String(Math.floor(frame / fps)).padStart(2, "0");
  const frmStr = String(frame % fps).padStart(2, "0");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: isLightCut ? PM_COLORS.bg : PM_COLORS.black,
        justifyContent: "center",
        alignItems: "center",
        padding: isPortrait ? "90px 48px 260px" : "60px 100px 150px",
        overflow: "hidden",
      }}
    >
      {/* Part A: Cinematic Fragment Convergence + Kinetic Hook */}
      {!isLightCut && (
        <>
          {fragments.map((frag, i) => {
            const p = spring({
              frame: Math.max(0, frame - i * 0.6),
              fps,
              config: { damping: 18, stiffness: 160 },
            });
            const fx = interpolate(p, [0, 1], [frag.startX, Math.cos(i) * 280]);
            const fy = interpolate(p, [0, 1], [frag.startY, Math.sin(i) * 160]);
            const fade = interpolate(frame, [cues.creams, cues.creams + 14], [0.75, 0.14], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  width: frag.size,
                  height: frag.size,
                  backgroundColor: frag.isOrange ? PM_COLORS.orange : "#FFFFFF",
                  opacity: fade,
                  transform: `translate(${fx}px, ${fy}px) rotate(${frag.rot + frame * 1.5}deg)`,
                }}
              />
            );
          })}

          {/* Mono HUD */}
          <div
            style={{
              position: "absolute",
              top: 40,
              left: 56,
              right: 56,
              display: "flex",
              justifyContent: "space-between",
              fontFamily: FONT_MONO,
              fontSize: 18,
              color: "#A3A3A3",
            }}
          >
            <span>SYSTEM · 01%</span>
            <span style={{ color: PM_COLORS.orange }}>● LIVE</span>
            <span>00:{secStr}:{frmStr}</span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 18,
              zIndex: 1,
            }}
          >
            <div style={{ transform: `scale(${0.65 + 0.35 * flashPop})` }}>
              <OrangeCore size={76} rotationDeg={frame * 2.2} />
            </div>

            <div style={{ fontFamily: FONT_MONO, fontSize: 20, color: "#A3A3A3", letterSpacing: "0.14em" }}>
              EXPENSIVE
            </div>

            <div
              style={{
                fontFamily: FONT_SANS,
                fontWeight: 800,
                fontSize: isPortrait ? 110 : 142,
                lineHeight: 0.9,
                letterSpacing: "-0.04em",
                color: frame >= cues.creams ? PM_COLORS.orange : PM_COLORS.bg,
                transform: `scale(${frame >= cues.creams ? 0.88 + 0.12 * flashPop : 1})`,
              }}
            >
              CREAMS
            </div>

            <KineticText
              text="WON'T FIX A TIRED SYSTEM."
              startFrame={cues.creams + 8}
              stagger={1.1}
              fontSize={isPortrait ? 36 : 44}
              color={PM_COLORS.bg}
              highlightWord="SYSTEM"
              highlightColor={PM_COLORS.orange}
            />
          </div>
        </>
      )}

      {/* Part B: Product Promise — Kinetic Headline + Dimensional Cards */}
      {isLightCut && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 30,
            transform: `translateX(${exitX}px) scale(${0.92 + 0.08 * skinPop})`,
            opacity: skinPop * exitOpacity,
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
                letterSpacing: "0.06em",
                boxShadow: SHADOWS.orangeGlow,
              }}
            >
              ▶ SYSTEM PRO
            </div>
          </div>

          <KineticText
            text="Built from the inside."
            startFrame={cues.skin + 2}
            stagger={1.3}
            fontSize={isPortrait ? 60 : 78}
            color={PM_COLORS.ink}
            highlightWord="inside"
            highlightColor={PM_COLORS.orange}
          />

          <div style={{ display: "flex", gap: 18, flexWrap: "wrap", justifyContent: "center" }}>
            {["Clean Skin", "Strong Hair", "Fit Body"].map((label, idx) => {
              const cardPop = spring({
                frame: Math.max(0, frame - (cues.skin + 10 + idx * 7)),
                fps,
                config: { damping: 14, stiffness: 240 },
              });
              const active = idx === 2 && insidePop > 0.5;
              return (
                <div
                  key={label}
                  style={{
                    backgroundColor: active ? PM_COLORS.ink : PM_COLORS.surface,
                    color: active ? PM_COLORS.bg : PM_COLORS.ink,
                    border: `2px solid ${active ? PM_COLORS.ink : PM_COLORS.border}`,
                    borderRadius: 18,
                    padding: "16px 32px",
                    fontFamily: FONT_SANS,
                    fontWeight: 800,
                    fontSize: 28,
                    transform: `perspective(800px) rotateX(${(1 - cardPop) * 28}deg) translateY(${(1 - cardPop) * 22}px)`,
                    opacity: cardPop,
                  }}
                >
                  {label}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
