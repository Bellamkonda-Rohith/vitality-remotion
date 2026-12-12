import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { RISO_COLORS } from "../styles/tokens";
import { FONT_ANTON, FONT_BRICOLAGE, FONT_SPACE_MONO } from "../styles/fonts";
import { RisoPaperCanvas } from "../components/RisoPaperCanvas";
import { RisoRibbonWipe, getVoiceEnergy } from "../components/RisoFX";
import beatTimings from "../data/beatTimings.json";

export const RisoScene04: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s4 = beatTimings.scenes[3];
  const cues = s4.cues;
  const energy = getVoiceEnergy(s4.startFrame + frame);

  const camScale = interpolate(frame, [0, s4.durationFrames], [1.0, 1.04]);
  const wPop = spring({ frame: Math.max(0, frame - cues.weights), fps, config: { damping: 14, stiffness: 230 } });
  const kPop = spring({ frame: Math.max(0, frame - cues.walk), fps, config: { damping: 14, stiffness: 230 } });
  const rPop = spring({ frame: Math.max(0, frame - cues.rinse), fps, config: { damping: 14, stiffness: 230 } });

  // True voice-driven heartbeat pulse
  const beat = 1 + energy * 0.085;

  const cards = [
    { tag: "FLOW_01", title: "3x / wk Resistance", sub: "Lean muscle & hormone drive", color: RISO_COLORS.coral, pop: wPop, frameAt: cues.weights },
    { tag: "FLOW_02", title: "30m Brisk Walk", sub: "Oxygen & scalp circulation", color: RISO_COLORS.lime, pop: kPop, frameAt: cues.walk },
    { tag: "FLOW_03", title: "Post-Sweat Rinse", sub: "Keep skin pores clear", color: RISO_COLORS.paperWhite, pop: rPop, frameAt: cues.rinse },
  ];

  return (
    <RisoPaperCanvas>
      <AbsoluteFill
        style={{
          padding: "46px 120px 130px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          transform: `scale(${camScale})`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ fontFamily: FONT_ANTON, fontSize: 118, lineHeight: 0.9, color: RISO_COLORS.ink }}>
            PILLAR 02 · <span style={{ color: RISO_COLORS.coral }}>BLOOD FLOW</span>
          </div>
          <div style={{ fontFamily: FONT_SPACE_MONO, fontWeight: 700, fontSize: 20, color: RISO_COLORS.ink }}>
            CIRCULATION // SYSTEM 02
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 56, width: "100%" }}>
          <div
            style={{
              width: 500,
              height: 500,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${beat})`,
              mixBlendMode: "multiply",
            }}
          >
            <Img
              src={staticFile("riso-art/flow_heart.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
            {cards.map((c) => {
              const active = frame >= c.frameAt;
              return (
                <div
                  key={c.tag}
                  style={{
                    backgroundColor: active ? c.color : RISO_COLORS.paperWhite,
                    color: active && c.color === RISO_COLORS.coral ? "#FFFFFF" : RISO_COLORS.ink,
                    border: `3px solid ${RISO_COLORS.ink}`,
                    boxShadow: `7px 7px 0px ${RISO_COLORS.ink}`,
                    padding: "22px 28px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    transform: `translateX(${(1 - c.pop) * 32}px) scale(${0.92 + 0.08 * c.pop})`,
                    opacity: 0.4 + 0.6 * c.pop,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: FONT_SPACE_MONO, fontWeight: 700, fontSize: 15, opacity: 0.85 }}>
                      {c.tag}
                    </div>
                    <div style={{ fontFamily: FONT_BRICOLAGE, fontWeight: 800, fontSize: 32 }}>{c.title}</div>
                    <div style={{ fontFamily: FONT_BRICOLAGE, fontSize: 18, opacity: 0.85 }}>{c.sub}</div>
                  </div>
                  <div
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: 999,
                      backgroundColor: active ? RISO_COLORS.ink : "transparent",
                      border: `3px solid ${RISO_COLORS.ink}`,
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
      <RisoRibbonWipe durationFrames={s4.durationFrames} color={RISO_COLORS.ink} />
    </RisoPaperCanvas>
  );
};
