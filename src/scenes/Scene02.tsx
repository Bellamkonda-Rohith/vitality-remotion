import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, SHADOWS } from "../styles/tokens";
import { fontSans, fontSerif } from "../styles/fonts";
import { VitalityOrb } from "../components/VitalityOrb";
import { FigmaBox } from "../components/FigmaBox";
import { GrainOverlay } from "../components/GrainOverlay";
import beatTimings from "../data/beatTimings.json";

export const Scene02: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isPortrait = height > width;
  const cues = beatTimings.scenes[1].cues;

  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 200 } });
  const redShift = interpolate(frame, [cues.sugar - 6, cues.sugar + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sugarPop = spring({ frame: Math.max(0, frame - cues.sugar), fps, config: { damping: 16, stiffness: 220 } });
  const sittingPop = spring({ frame: Math.max(0, frame - cues.sitting), fps, config: { damping: 16, stiffness: 220 } });
  const stepperPop = spring({ frame: Math.max(0, frame - cues.skinBreak), fps, config: { damping: 18, stiffness: 200 } });
  const crashPulse = frame >= cues.energy ? 1 + Math.sin((frame - cues.energy) * 0.4) * 0.04 : 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.lightCanvas,
        justifyContent: "center",
        alignItems: "center",
        padding: isPortrait ? "90px 56px 260px" : "60px 100px 150px",
      }}
    >
      {/* Radial Alert-Red Wash */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 42%, ${COLORS.alertWash} 0%, rgba(254,226,226,0.2) 58%, transparent 100%)`,
          opacity: redShift,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: isPortrait ? 44 : 36,
          width: "100%",
          maxWidth: 1200,
          zIndex: 1,
        }}
      >
        {/* Asymmetric Split: Orb in Figma Box + Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: isPortrait ? "column" : "row",
            alignItems: "center",
            justifyContent: "center",
            gap: isPortrait ? 38 : 72,
            transform: `scale(${0.92 + 0.08 * enter})`,
          }}
        >
          <div style={{ position: "relative", transform: `scale(${crashPulse})` }}>
            <FigmaBox color={redShift > 0.4 ? COLORS.alertRed : COLORS.primaryBlue} padding={28}>
              <VitalityOrb size={isPortrait ? 180 : 200} alert={redShift > 0.4} />
            </FigmaBox>

            {/* Curved Connector Pill 1: Sugar Spikes */}
            {frame >= cues.sugar && (
              <div
                style={{
                  position: "absolute",
                  top: -36,
                  left: isPortrait ? -55 : -190,
                  transform: `scale(${sugarPop})`,
                  backgroundColor: COLORS.white,
                  border: `2px solid ${COLORS.alertRed}`,
                  color: COLORS.alertRed,
                  borderRadius: 999,
                  padding: "10px 22px",
                  fontFamily: fontSans,
                  fontWeight: 700,
                  fontSize: 22,
                  whiteSpace: "nowrap",
                  boxShadow: SHADOWS.card,
                }}
              >
                Sugar Spikes &amp; Low Water
              </div>
            )}

            {/* Curved Connector Pill 2: Sitting All Day */}
            {frame >= cues.sitting && (
              <div
                style={{
                  position: "absolute",
                  bottom: -36,
                  right: isPortrait ? -45 : -180,
                  transform: `scale(${sittingPop})`,
                  backgroundColor: COLORS.white,
                  border: `2px solid ${COLORS.alertRed}`,
                  color: COLORS.alertRed,
                  borderRadius: 999,
                  padding: "10px 22px",
                  fontFamily: fontSans,
                  fontWeight: 700,
                  fontSize: 22,
                  whiteSpace: "nowrap",
                  boxShadow: SHADOWS.card,
                }}
              >
                Sitting All Day
              </div>
            )}
          </div>

          <div style={{ textAlign: isPortrait ? "center" : "left", maxWidth: 520 }}>
            <div
              style={{
                fontFamily: fontSans,
                fontWeight: 700,
                fontSize: 20,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: redShift > 0.4 ? COLORS.alertRed : COLORS.primaryBlue,
                marginBottom: 10,
              }}
            >
              THE ROOT PROBLEM
            </div>
            <div
              style={{
                fontFamily: fontSans,
                fontWeight: 700,
                fontSize: isPortrait ? 52 : 58,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: COLORS.ink,
              }}
            >
              What&apos;s actually{" "}
              <span style={{ fontFamily: fontSerif, fontStyle: "italic", color: COLORS.alertRed }}>
                breaking?
              </span>
            </div>
          </div>
        </div>

        {/* Clean Horizontal Stepper with Skipped Red Pills */}
        <div
          style={{
            backgroundColor: COLORS.white,
            border: `1px solid ${COLORS.borderSubtle}`,
            boxShadow: SHADOWS.card,
            borderRadius: 24,
            padding: isPortrait ? "26px 28px" : "24px 40px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
            opacity: stepperPop,
            transform: `translateY(${(1 - stepperPop) * 24}px)`,
            width: isPortrait ? "100%" : "auto",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: isPortrait ? 14 : 28,
              fontFamily: fontSans,
              fontWeight: 700,
              fontSize: isPortrait ? 24 : 26,
              color: COLORS.ink,
            }}
          >
            <span>Quick Fix</span>
            <span style={{ color: COLORS.inkMuted }}>→</span>
            <span>Serum</span>
            <span style={{ color: COLORS.inkMuted }}>→</span>
            <span style={{ color: COLORS.alertRed }}>Breakouts &amp; Thinning</span>
          </div>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
            {["No Fuel", "No Flow", "Energy Crash"].map((tag) => (
              <div
                key={tag}
                style={{
                  border: `1.5px solid ${COLORS.alertRed}`,
                  backgroundColor: COLORS.alertWash,
                  color: "#B91C1C",
                  borderRadius: 999,
                  padding: "8px 20px",
                  fontFamily: fontSans,
                  fontWeight: 700,
                  fontSize: 20,
                }}
              >
                ✕ {tag}
              </div>
            ))}
          </div>
        </div>
      </div>

      <GrainOverlay opacity={0.04} />
    </AbsoluteFill>
  );
};
