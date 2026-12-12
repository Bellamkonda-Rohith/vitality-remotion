import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { RISO_COLORS } from "../styles/tokens";
import { FONT_ANTON, FONT_BRICOLAGE, FONT_SPACE_MONO } from "../styles/fonts";
import { RisoPaperCanvas, FigmaPointerTag } from "../components/RisoPaperCanvas";
import { MaskingTape, RisoRibbonWipe, getVoiceEnergy } from "../components/RisoFX";
import beatTimings from "../data/beatTimings.json";

export const RisoScene02: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s2 = beatTimings.scenes[1];
  const cues = s2.cues;
  const energy = getVoiceEnergy(s2.startFrame + frame);

  const camScale = interpolate(frame, [0, s2.durationFrames], [1.0, 1.04]);
  const exitTilt = interpolate(frame, [s2.durationFrames - 10, s2.durationFrames], [0, 16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const circleDraw = interpolate(frame, [6, 26], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const sugarPop = spring({ frame: Math.max(0, frame - cues.sugar), fps, config: { damping: 14, stiffness: 240 } });
  const sitPop = spring({ frame: Math.max(0, frame - cues.sitting), fps, config: { damping: 14, stiffness: 240 } });
  const crashPop = spring({ frame: Math.max(0, frame - cues.skinBreak), fps, config: { damping: 14, stiffness: 240 } });

  return (
    <RisoPaperCanvas>
      <AbsoluteFill
        style={{
          justifyContent: "space-between",
          alignItems: "center",
          padding: "52px 120px 125px",
          transform: `perspective(1400px) rotateY(${exitTilt}deg) scale(${camScale})`,
        }}
      >
        <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ position: "relative", fontFamily: FONT_ANTON, fontSize: 112, lineHeight: 0.92, color: RISO_COLORS.ink }}>
            WHAT&apos;S{" "}
            <span style={{ position: "relative", color: RISO_COLORS.coral }}>
              BREAKING?
              <svg
                width="440"
                height="130"
                viewBox="0 0 440 130"
                style={{ position: "absolute", left: -18, top: -12, pointerEvents: "none", overflow: "visible" }}
              >
                <ellipse
                  cx="220"
                  cy="65"
                  rx="210"
                  ry="54"
                  fill="none"
                  stroke={RISO_COLORS.ink}
                  strokeWidth="5"
                  strokeDasharray="900"
                  strokeDashoffset={900 * (1 - circleDraw)}
                  transform="rotate(-2 220 65)"
                />
              </svg>
            </span>
          </div>
          <div style={{ fontFamily: FONT_SPACE_MONO, fontWeight: 700, fontSize: 20, color: RISO_COLORS.ink }}>
            DIAGNOSTIC // PRINT_02
          </div>
        </div>

        {/* Center: Sugar Crash Risograph Collage + Pointer Tags */}
        <div style={{ display: "flex", gap: 28, width: "100%", justifyContent: "center", alignItems: "center" }}>
          <FigmaPointerTag label="SUGAR SPIKES" sub="+ LOW WATER" color="coral" side="left" pop={sugarPop} />

          <div
            style={{
              position: "relative",
              width: 390,
              height: 390,
              mixBlendMode: "multiply",
              transform: `scale(${0.95 + energy * 0.06})`,
            }}
          >
            <Img
              src={staticFile("riso-art/sugar_crash.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </div>

          <FigmaPointerTag label="SITTING ALL DAY" sub="ZERO FLOW" color="lime" side="right" pop={sitPop} />
        </div>

        <div
          style={{
            position: "relative",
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
          <div style={{ position: "absolute", top: -14, right: 32 }}>
            <MaskingTape startFrame={cues.skinBreak} angle={12} width={76} />
          </div>
          ✕ BREAKOUTS · HAIR THINNING · ENERGY CRASH
        </div>
      </AbsoluteFill>
      <RisoRibbonWipe durationFrames={s2.durationFrames} color={RISO_COLORS.lime} />
    </RisoPaperCanvas>
  );
};
