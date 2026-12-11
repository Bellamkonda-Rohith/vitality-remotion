import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { RISO_COLORS } from "../styles/tokens";
import { FONT_ANTON, FONT_BRICOLAGE, FONT_SPACE_MONO } from "../styles/fonts";
import { RisoPaperCanvas, FigmaPointerTag } from "../components/RisoPaperCanvas";
import beatTimings from "../data/beatTimings.json";

export const RisoScene02: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s2 = beatTimings.scenes[1];
  const cues = s2.cues;

  const camScale = interpolate(frame, [0, s2.durationFrames], [1.0, 1.04]);
  const sugarPop = spring({ frame: Math.max(0, frame - cues.sugar), fps, config: { damping: 14, stiffness: 240 } });
  const sitPop = spring({ frame: Math.max(0, frame - cues.sitting), fps, config: { damping: 14, stiffness: 240 } });
  const crashPop = spring({ frame: Math.max(0, frame - cues.skinBreak), fps, config: { damping: 14, stiffness: 240 } });

  return (
    <RisoPaperCanvas>
      <AbsoluteFill
        style={{
          justifyContent: "space-between",
          alignItems: "center",
          padding: "56px 120px 130px",
          transform: `scale(${camScale})`,
        }}
      >
        {/* Top Giant Anton Headline */}
        <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ fontFamily: FONT_ANTON, fontSize: 112, lineHeight: 0.92, color: RISO_COLORS.ink }}>
            WHAT&apos;S{" "}
            <span style={{ color: RISO_COLORS.coral }}>BREAKING?</span>
          </div>
          <div style={{ fontFamily: FONT_SPACE_MONO, fontWeight: 700, fontSize: 20, color: RISO_COLORS.ink }}>
            DIAGNOSTIC // PRINT_02
          </div>
        </div>

        {/* Center Collage Cards + Pointer Tags */}
        <div style={{ display: "flex", gap: 36, width: "100%", justifyContent: "center", alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
            <FigmaPointerTag label="SUGAR SPIKES" sub="+ LOW WATER" color="coral" side="left" pop={sugarPop} />
          </div>

          <div
            style={{
              backgroundColor: RISO_COLORS.paperWhite,
              border: `3px solid ${RISO_COLORS.ink}`,
              boxShadow: `10px 10px 0px ${RISO_COLORS.ink}`,
              padding: "36px 48px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
              transform: "rotate(-1deg)",
            }}
          >
            <div style={{ fontFamily: FONT_SPACE_MONO, fontWeight: 700, fontSize: 18, color: RISO_COLORS.coral }}>
              [SYSTEM ANOMALY]
            </div>
            <div style={{ fontFamily: FONT_BRICOLAGE, fontWeight: 800, fontSize: 40, color: RISO_COLORS.ink }}>
              SKIN · HAIR · ENERGY
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
            <FigmaPointerTag label="SITTING ALL DAY" sub="ZERO FLOW" color="lime" side="right" pop={sitPop} />
          </div>
        </div>

        {/* Bottom Stamp */}
        <div
          style={{
            backgroundColor: RISO_COLORS.ink,
            color: RISO_COLORS.lime,
            border: `3px solid ${RISO_COLORS.ink}`,
            padding: "16px 42px",
            fontFamily: FONT_BRICOLAGE,
            fontWeight: 800,
            fontSize: 32,
            letterSpacing: "0.02em",
            opacity: crashPop,
            transform: `scale(${0.9 + 0.1 * crashPop}) rotate(0.8deg)`,
          }}
        >
          ✕ BREAKOUTS · HAIR THINNING · ENERGY CRASH
        </div>
      </AbsoluteFill>
    </RisoPaperCanvas>
  );
};
