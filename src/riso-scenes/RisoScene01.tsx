import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { RISO_COLORS } from "../styles/tokens";
import { FONT_ANTON, FONT_BRICOLAGE, FONT_SPACE_MONO } from "../styles/fonts";
import { RisoPaperCanvas } from "../components/RisoPaperCanvas";
import { RisoHeadline } from "../components/RisoHeadline";
import { MaskingTape, RisoRibbonWipe, getVoiceEnergy } from "../components/RisoFX";
import beatTimings from "../data/beatTimings.json";

export const RisoScene01: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s1 = beatTimings.scenes[0];
  const cues = s1.cues;
  const energy = getVoiceEnergy(s1.startFrame + frame);

  const isPromise = frame >= cues.skin;
  const jarPop = spring({ frame: Math.max(0, frame - 2), fps, config: { damping: 14, stiffness: 220 } });
  const stripRip = spring({ frame: Math.max(0, frame - cues.system), fps, config: { damping: 15, stiffness: 240 } });
  const promisePop = spring({ frame: Math.max(0, frame - cues.skin), fps, config: { damping: 14, stiffness: 220 } });
  const insidePop = spring({ frame: Math.max(0, frame - cues.inside), fps, config: { damping: 14, stiffness: 220 } });

  const camScale = interpolate(frame, [0, s1.durationFrames], [1.0, 1.04]);
  const exitTilt = interpolate(frame, [s1.durationFrames - 10, s1.durationFrames], [0, -18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <RisoPaperCanvas>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "44px 120px 120px",
          transform: `perspective(1400px) rotateY(${exitTilt}deg) scale(${camScale})`,
        }}
      >
        {!isPromise && (
          <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", maxWidth: 1380 }}>
            {/* Cracked Luxury Cream Jar Risograph Illustration */}
            <div
              style={{
                width: 440,
                height: 440,
                flexShrink: 0,
                mixBlendMode: "multiply",
                transform: `scale(${0.86 + 0.14 * jarPop + energy * 0.05}) rotate(${energy * 2 - 1}deg)`,
              }}
            >
              <Img
                src={staticFile("riso-art/cream_jar.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 20 }}>
              <div
                style={{
                  fontFamily: FONT_SPACE_MONO,
                  fontWeight: 700,
                  fontSize: 20,
                  letterSpacing: "0.14em",
                  color: RISO_COLORS.muted,
                }}
              >
                FIG 01 // TACTILE TRUTH
              </div>

              <RisoHeadline text="EXPENSIVE CREAMS" startFrame={cues.creams} fontSize={134} />

              <div
                style={{
                  backgroundColor: RISO_COLORS.coral,
                  color: "#FFFFFF",
                  padding: "14px 40px",
                  border: `3px solid ${RISO_COLORS.ink}`,
                  boxShadow: `6px 6px 0px ${RISO_COLORS.ink}`,
                  fontFamily: FONT_BRICOLAGE,
                  fontWeight: 800,
                  fontSize: 38,
                  transform: `rotate(-1.5deg) scale(${stripRip})`,
                  opacity: stripRip,
                }}
              >
                WON&apos;T FIX A TIRED SYSTEM.
              </div>
            </div>
          </div>
        )}

        {isPromise && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 36,
              transform: `scale(${0.92 + 0.08 * promisePop})`,
              opacity: promisePop,
            }}
          >
            <div
              style={{
                fontFamily: FONT_ANTON,
                fontSize: 132,
                lineHeight: 0.95,
                color: RISO_COLORS.ink,
                textAlign: "center",
              }}
            >
              BUILT FROM THE{" "}
              <span
                style={{
                  backgroundColor: RISO_COLORS.lime,
                  padding: "0 22px",
                  border: `3px solid ${RISO_COLORS.ink}`,
                  boxShadow: `6px 6px 0px ${RISO_COLORS.ink}`,
                }}
              >
                INSIDE.
              </span>
            </div>

            <div style={{ display: "flex", gap: 28 }}>
              {[
                { label: "CLEAN SKIN", color: RISO_COLORS.paperWhite, rot: -2 },
                { label: "STRONG HAIR", color: RISO_COLORS.lime, rot: 1.5 },
                { label: "FIT BODY", color: RISO_COLORS.coral, rot: -1 },
              ].map((s, idx) => {
                const start = cues.skin + idx * 7;
                const p = spring({
                  frame: Math.max(0, frame - start),
                  fps,
                  config: { damping: 14, stiffness: 240 },
                });
                const isHighlight = idx === 2 && insidePop > 0.5;
                return (
                  <div
                    key={s.label}
                    style={{
                      position: "relative",
                      backgroundColor: isHighlight ? RISO_COLORS.coral : s.color,
                      color: isHighlight ? "#FFFFFF" : RISO_COLORS.ink,
                      border: `3px solid ${RISO_COLORS.ink}`,
                      boxShadow: `6px 6px 0px ${RISO_COLORS.ink}`,
                      padding: "20px 36px",
                      fontFamily: FONT_BRICOLAGE,
                      fontWeight: 800,
                      fontSize: 32,
                      transform: `rotate(${s.rot}deg) scale(${p})`,
                      opacity: p,
                    }}
                  >
                    <div style={{ position: "absolute", top: -14, left: 20 }}>
                      <MaskingTape startFrame={start + 3} angle={-14} width={66} />
                    </div>
                    {s.label}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </AbsoluteFill>
      <RisoRibbonWipe durationFrames={s1.durationFrames} color={RISO_COLORS.coral} />
    </RisoPaperCanvas>
  );
};
