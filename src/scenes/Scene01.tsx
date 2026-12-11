import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, SHADOWS } from "../styles/tokens";
import { fontSans, fontSerif } from "../styles/fonts";
import { VitalityOrb } from "../components/VitalityOrb";
import { BlurWordReveal } from "../components/BlurWordReveal";
import { GrainOverlay } from "../components/GrainOverlay";
import beatTimings from "../data/beatTimings.json";

export const Scene01: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isPortrait = height > width;
  const cues = beatTimings.scenes[0].cues;

  // 1s Puran-style high-contrast flash right on "creams" -> "system"
  const inFlash = frame >= cues.creams && frame < cues.system + 6;
  const flashIn = spring({ frame: frame - cues.creams, fps, config: { damping: 14, stiffness: 280 } });

  // Cursor click on "+ New Routine" before flash
  const cursorX = interpolate(frame, [0, 14], [isPortrait ? 320 : 480, 0], { extrapolateRight: "clamp" });
  const cursorY = interpolate(frame, [0, 14], [240, 12], { extrapolateRight: "clamp" });
  const clickScale = frame >= 12 && frame <= 18 ? 0.9 : 1;

  // Wireframe draw-on -> glossy assemble synced to "system"
  const wireframeDraw = interpolate(frame, [cues.system - 10, cues.system + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const assemble = interpolate(frame, [cues.system + 12, cues.system + 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const orbPop = spring({ frame: Math.max(0, frame - cues.system), fps, config: { damping: 16, stiffness: 180 } });

  const skinPop = spring({ frame: Math.max(0, frame - cues.skin), fps, config: { damping: 16, stiffness: 200 } });
  const insidePop = spring({ frame: Math.max(0, frame - cues.inside), fps, config: { damping: 16, stiffness: 200 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: inFlash ? COLORS.hookPurple : COLORS.lightCanvas,
        justifyContent: "center",
        alignItems: "center",
        padding: isPortrait ? "90px 56px 260px" : "60px 100px 150px",
      }}
    >
      {/* Pre-flash: "+ New Routine" pill + cursor */}
      {frame < cues.creams && (
        <div style={{ position: "relative", transform: `scale(${clickScale})` }}>
          <div
            style={{
              backgroundColor: COLORS.white,
              border: `1.5px solid ${COLORS.borderSubtle}`,
              boxShadow: SHADOWS.card,
              borderRadius: 999,
              padding: "22px 46px",
              fontFamily: fontSans,
              fontWeight: 700,
              fontSize: 34,
              color: COLORS.ink,
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <span style={{ color: COLORS.primaryBlue, fontSize: 40 }}>+</span>
            New Routine
          </div>
          {/* Blue Motion Cursor */}
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            style={{
              position: "absolute",
              right: -12,
              bottom: -22,
              transform: `translate(${cursorX}px, ${cursorY}px)`,
              filter: frame < 12 ? "drop-shadow(10px 6px 8px rgba(46,91,255,0.45))" : "drop-shadow(0 6px 12px rgba(15,23,42,0.2))",
            }}
          >
            <path d="M4 2L20 11L12.5 13.5L10 21L4 2Z" fill={COLORS.primaryBlue} stroke={COLORS.white} strokeWidth="1.5" />
          </svg>
        </div>
      )}

      {/* High-contrast 1s flash on "CREAMS" */}
      {inFlash && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            transform: `scale(${0.86 + 0.14 * flashIn})`,
          }}
        >
          <span
            style={{
              fontFamily: fontSans,
              fontWeight: 700,
              fontSize: isPortrait ? 34 : 38,
              letterSpacing: "0.14em",
              color: "rgba(255,255,255,0.75)",
              textTransform: "uppercase",
            }}
          >
            EXPENSIVE
          </span>
          <span
            style={{
              fontFamily: fontSerif,
              fontStyle: "italic",
              fontSize: isPortrait ? 132 : 148,
              lineHeight: 0.95,
              color: "#FEF08A",
              textShadow: "0 18px 40px rgba(0,0,0,0.28)",
            }}
          >
            CREAMS
          </span>
          <span
            style={{
              fontFamily: fontSans,
              fontWeight: 600,
              fontSize: 30,
              color: COLORS.white,
              opacity: 0.9,
            }}
          >
            won&apos;t fix a tired system.
          </span>
        </div>
      )}

      {/* Post-flash: Wireframe-to-Glossy Vitality Orb + Gaussian Blur Typography */}
      {frame >= cues.system + 6 && (
        <div
          style={{
            display: "flex",
            flexDirection: isPortrait ? "column" : "row",
            alignItems: "center",
            justifyContent: "center",
            gap: isPortrait ? 42 : 76,
            maxWidth: 1380,
          }}
        >
          <div style={{ transform: `scale(${0.75 + 0.25 * orbPop})` }}>
            <VitalityOrb
              size={isPortrait ? 230 : 260}
              wireframeDraw={wireframeDraw}
              assemble={assemble}
              glow
              rotationDeg={interpolate(frame, [cues.system, 180], [0, 14])}
            />
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: isPortrait ? "center" : "flex-start",
              gap: 28,
              maxWidth: isPortrait ? 900 : 680,
            }}
          >
            <BlurWordReveal
              words={["Built", "from", "the", "inside."]}
              startFrame={cues.system + 6}
              stagger={5}
              highlightWord="inside"
              highlightColor={COLORS.primaryBlue}
              dimLeadCount={2}
              fontSize={isPortrait ? 58 : 66}
              serifFont={fontSerif}
              sansFont={fontSans}
              center={isPortrait}
            />

            {/* 3 Result Pills synced to "skin" */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: isPortrait ? "center" : "flex-start",
                gap: 14,
                opacity: skinPop,
                transform: `translateY(${(1 - skinPop) * 18}px)`,
              }}
            >
              {["Clean Skin", "Strong Hair", "Fit Body"].map((label, idx) => (
                <div
                  key={label}
                  style={{
                    backgroundColor: idx === 2 && insidePop > 0.5 ? COLORS.primaryBlue : COLORS.white,
                    color: idx === 2 && insidePop > 0.5 ? COLORS.white : COLORS.ink,
                    border: `1px solid ${COLORS.borderSubtle}`,
                    boxShadow: SHADOWS.card,
                    borderRadius: 999,
                    padding: "14px 26px",
                    fontFamily: fontSans,
                    fontWeight: 700,
                    fontSize: 26,
                  }}
                >
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <GrainOverlay opacity={0.04} />
    </AbsoluteFill>
  );
};
