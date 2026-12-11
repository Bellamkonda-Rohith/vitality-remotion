import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { RISO_COLORS } from "../styles/tokens";
import { FONT_ANTON, FONT_BRICOLAGE, FONT_SPACE_MONO } from "../styles/fonts";
import { RisoPaperCanvas } from "../components/RisoPaperCanvas";
import beatTimings from "../data/beatTimings.json";

export const RisoScene01: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s1 = beatTimings.scenes[0];
  const cues = s1.cues;

  const isPromise = frame >= cues.skin;
  const creamsSlam = spring({ frame: Math.max(0, frame - cues.creams), fps, config: { damping: 12, stiffness: 280 } });
  const stripRip = spring({ frame: Math.max(0, frame - cues.system), fps, config: { damping: 15, stiffness: 240 } });
  const promisePop = spring({ frame: Math.max(0, frame - cues.skin), fps, config: { damping: 14, stiffness: 220 } });
  const insidePop = spring({ frame: Math.max(0, frame - cues.inside), fps, config: { damping: 14, stiffness: 220 } });

  const camScale = interpolate(frame, [0, s1.durationFrames], [1.0, 1.04]);

  return (
    <RisoPaperCanvas>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "56px 120px 130px",
          transform: `scale(${camScale})`,
        }}
      >
        {!isPromise && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 18 }}>
            <div
              style={{
                fontFamily: FONT_SPACE_MONO,
                fontWeight: 700,
                fontSize: 22,
                letterSpacing: "0.14em",
                color: RISO_COLORS.muted,
              }}
            >
              FIG 01 // TACTILE TRUTH
            </div>

            <div
              style={{
                fontFamily: FONT_ANTON,
                fontSize: 168,
                lineHeight: 0.9,
                letterSpacing: "0.01em",
                color: RISO_COLORS.ink,
                transform: `scale(${frame >= cues.creams ? 0.88 + 0.12 * creamsSlam : 1})`,
              }}
            >
              EXPENSIVE CREAMS
            </div>

            {/* Torn-Paper Electric Coral Strip */}
            <div
              style={{
                backgroundColor: RISO_COLORS.coral,
                color: "#FFFFFF",
                padding: "14px 44px",
                border: `3px solid ${RISO_COLORS.ink}`,
                boxShadow: `6px 6px 0px ${RISO_COLORS.ink}`,
                fontFamily: FONT_BRICOLAGE,
                fontWeight: 800,
                fontSize: 42,
                transform: `rotate(-1.5deg) scale(${stripRip})`,
                opacity: stripRip,
              }}
            >
              WON&apos;T FIX A TIRED SYSTEM.
            </div>
          </div>
        )}

        {isPromise && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 34,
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

            <div style={{ display: "flex", gap: 24 }}>
              {[
                { label: "CLEAN SKIN", color: RISO_COLORS.paperWhite, rot: -2 },
                { label: "STRONG HAIR", color: RISO_COLORS.lime, rot: 1.5 },
                { label: "FIT BODY", color: RISO_COLORS.coral, rot: -1, darkText: false },
              ].map((s, idx) => {
                const p = spring({
                  frame: Math.max(0, frame - (cues.skin + idx * 7)),
                  fps,
                  config: { damping: 14, stiffness: 240 },
                });
                const isHighlight = idx === 2 && insidePop > 0.5;
                return (
                  <div
                    key={s.label}
                    style={{
                      backgroundColor: isHighlight ? RISO_COLORS.coral : s.color,
                      color: isHighlight ? "#FFFFFF" : RISO_COLORS.ink,
                      border: `3px solid ${RISO_COLORS.ink}`,
                      boxShadow: `6px 6px 0px ${RISO_COLORS.ink}`,
                      padding: "18px 34px",
                      fontFamily: FONT_BRICOLAGE,
                      fontWeight: 800,
                      fontSize: 32,
                      transform: `rotate(${s.rot}deg) scale(${p})`,
                      opacity: p,
                    }}
                  >
                    {s.label}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </AbsoluteFill>
    </RisoPaperCanvas>
  );
};
