import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { RISO_COLORS } from "../styles/tokens";
import { FONT_ANTON, FONT_BRICOLAGE, FONT_SPACE_MONO } from "../styles/fonts";
import { RisoPaperCanvas } from "../components/RisoPaperCanvas";
import beatTimings from "../data/beatTimings.json";

export const RisoScene06: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = beatTimings.scenes[5].cues;

  const cutFrame = Math.max(76, cues.rebuild - 6);
  const cutToOutro = frame >= cutFrame;
  const stackPop = spring({ frame: Math.max(0, frame - cues.stack), fps, config: { damping: 14, stiffness: 220 } });
  const outroPop = spring({ frame: Math.max(0, frame - cutFrame), fps, config: { damping: 14, stiffness: 230 } });

  const pillars = [
    { num: "01", title: "FUEL", desc: "Protein · Fiber · 3L Water", bg: RISO_COLORS.coral, fg: "#FFFFFF", rot: -1.5 },
    { num: "02", title: "FLOW", desc: "3x Weights · 30m Walk", bg: RISO_COLORS.lime, fg: RISO_COLORS.ink, rot: 1 },
    { num: "03", title: "REPAIR", desc: "7–8h Deep Sleep", bg: RISO_COLORS.paperWhite, fg: RISO_COLORS.ink, rot: -1 },
  ];

  return (
    <RisoPaperCanvas>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "56px 120px 130px",
        }}
      >
        {!cutToOutro && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30, width: "100%", maxWidth: 1220 }}>
            <div style={{ fontFamily: FONT_SPACE_MONO, fontWeight: 700, fontSize: 22, color: RISO_COLORS.ink }}>
              DAILY STACK // 01 + 02 + 03
            </div>

            <div style={{ display: "flex", gap: 28, width: "100%" }}>
              {pillars.map((p, idx) => {
                const pSpring = spring({
                  frame: Math.max(0, frame - (cues.stack + idx * 5)),
                  fps,
                  config: { damping: 14, stiffness: 230 },
                });
                return (
                  <div
                    key={p.num}
                    style={{
                      flex: 1,
                      backgroundColor: p.bg,
                      color: p.fg,
                      border: `3px solid ${RISO_COLORS.ink}`,
                      boxShadow: `8px 8px 0px ${RISO_COLORS.ink}`,
                      padding: "36px 26px",
                      textAlign: "center",
                      transform: `rotate(${p.rot}deg) scale(${0.82 + 0.18 * pSpring})`,
                      opacity: stackPop,
                    }}
                  >
                    <div style={{ fontFamily: FONT_SPACE_MONO, fontWeight: 700, fontSize: 18 }}>PILLAR {p.num}</div>
                    <div style={{ fontFamily: FONT_ANTON, fontSize: 64, margin: "6px 0" }}>{p.title}</div>
                    <div style={{ fontFamily: FONT_BRICOLAGE, fontWeight: 700, fontSize: 22 }}>{p.desc}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {cutToOutro && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 30,
              transform: `scale(${0.9 + 0.1 * outroPop})`,
              opacity: outroPop,
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: FONT_ANTON, fontSize: 136, lineHeight: 0.92, color: RISO_COLORS.ink }}>
              YOUR TURN TO{" "}
              <span
                style={{
                  backgroundColor: RISO_COLORS.lime,
                  padding: "0 24px",
                  border: `3px solid ${RISO_COLORS.ink}`,
                  boxShadow: `8px 8px 0px ${RISO_COLORS.ink}`,
                }}
              >
                REBUILD.
              </span>
            </div>

            <div
              style={{
                backgroundColor: RISO_COLORS.coral,
                color: "#FFFFFF",
                border: `3px solid ${RISO_COLORS.ink}`,
                boxShadow: `7px 7px 0px ${RISO_COLORS.ink}`,
                padding: "18px 46px",
                fontFamily: FONT_BRICOLAGE,
                fontWeight: 800,
                fontSize: 30,
                transform: "rotate(-1deg)",
              }}
            >
              SAVE THIS BLUEPRINT ↗
            </div>
          </div>
        )}
      </AbsoluteFill>
    </RisoPaperCanvas>
  );
};
