import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PM_COLORS, SHADOWS } from "../styles/tokens";
import { FONT_MONO, FONT_ORBITRON, FONT_SANS } from "../styles/fonts";
import { KineticText } from "../components/KineticText";
import { OrangeCore } from "../components/OrangeCore";
import { FilmAndGridOverlay } from "../components/FilmAndGridOverlay";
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

  // Continuous micro-camera push (1.00 -> 1.05)
  const camScale = interpolate(frame, [0, s1.durationFrames], [1.0, 1.05]);

  // White flash-wipe from glowing OrangeCore right before Scene 1 Part B
  const coreWipeScale = interpolate(frame, [cues.skin - 8, cues.skin], [1, 24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Compress 3 cards horizontally into DIAGNOSTIC.EXE bar at end of Scene 1
  const compressGap = interpolate(frame, [s1.durationFrames - 12, s1.durationFrames], [18, -40], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitLift = interpolate(frame, [s1.durationFrames - 10, s1.durationFrames], [0, -60], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fragments = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const angle = (i / 18) * Math.PI * 2;
        return {
          startX: Math.cos(angle) * 820,
          startY: Math.sin(angle) * 480,
          size: 10 + (i % 4) * 9,
          rot: i * 32,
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
      <FilmAndGridOverlay dark={!isLightCut} />

      {/* Part A: Opening Fragments + Kinetic Hook */}
      {!isLightCut && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            transform: `scale(${camScale})`,
          }}
        >
          {fragments.map((frag, i) => {
            const p = spring({ frame: Math.max(0, frame - i * 0.5), fps, config: { damping: 18, stiffness: 170 } });
            const fx = interpolate(p, [0, 1], [frag.startX, Math.cos(i) * 320]);
            const fy = interpolate(p, [0, 1], [frag.startY, Math.sin(i) * 185]);
            const fade = interpolate(frame, [cues.creams, cues.creams + 14], [0.8, 0.16], {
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
                  transform: `translate(${fx}px, ${fy}px) rotate(${frag.rot + frame * 1.8}deg)`,
                }}
              />
            );
          })}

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
              zIndex: 2,
            }}
          >
            <div style={{ transform: `scale(${frame >= cues.skin - 8 ? coreWipeScale : 0.7 + 0.3 * flashPop})` }}>
              <OrangeCore size={78} rotationDeg={frame * 2.5} />
            </div>

            <div style={{ fontFamily: FONT_MONO, fontSize: 20, color: "#A3A3A3", letterSpacing: "0.14em" }}>
              EXPENSIVE
            </div>

            <div
              style={{
                fontFamily: FONT_SANS,
                fontWeight: 800,
                fontSize: isPortrait ? 110 : 146,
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
              stagger={1.0}
              fontSize={isPortrait ? 36 : 44}
              color={PM_COLORS.bg}
              highlightWord="SYSTEM"
              highlightColor={PM_COLORS.orange}
            />
          </div>
        </AbsoluteFill>
      )}

      {/* Part B: Product Promise — Kinetic Headline + 3D Flip Cards */}
      {isLightCut && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
            transform: `translateY(${exitLift}px) scale(${0.94 + 0.06 * skinPop})`,
            opacity: skinPop,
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
            stagger={1.2}
            fontSize={isPortrait ? 60 : 80}
            color={PM_COLORS.ink}
            highlightWord="inside"
            highlightColor={PM_COLORS.orange}
          />

          <div
            style={{
              display: "flex",
              gap: compressGap,
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {["Clean Skin", "Strong Hair", "Fit Body"].map((label, idx) => {
              const cardPop = spring({
                frame: Math.max(0, frame - (cues.skin + 8 + idx * 7)),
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
                    padding: "18px 34px",
                    fontFamily: FONT_SANS,
                    fontWeight: 800,
                    fontSize: 28,
                    transform: `perspective(900px) rotateX(${(1 - cardPop) * 42}deg) translateY(${(1 - cardPop) * 24}px)`,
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
