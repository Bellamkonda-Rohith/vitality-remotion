import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PM_COLORS, SHADOWS } from "../styles/tokens";
import { FONT_MONO, FONT_ORBITRON, FONT_SANS } from "../styles/fonts";
import beatTimings from "../data/beatTimings.json";

export const PMScene06: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isPortrait = height > width;
  const cues = beatTimings.scenes[5].cues;

  const cutToOutro = frame >= Math.max(76, cues.rebuild - 6);
  const stackPop = spring({ frame: Math.max(0, frame - cues.stack), fps, config: { damping: 18, stiffness: 190 } });
  const outroPop = spring({
    frame: Math.max(0, frame - Math.max(76, cues.rebuild - 6)),
    fps,
    config: { damping: 16, stiffness: 210 },
  });

  const scrollUp = interpolate(frame, [0, 90], [0, -80]);
  const scrollDown = interpolate(frame, [0, 90], [-80, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: cutToOutro ? PM_COLORS.bg : PM_COLORS.orange,
        justifyContent: "center",
        alignItems: "center",
        padding: isPortrait ? "86px 40px 250px" : "54px 80px 135px",
        overflow: "hidden",
      }}
    >
      {/* Part A: Prompt-Motion Dual-Direction Marquee Wall inside Brand Orange */}
      {!cutToOutro && (
        <div
          style={{
            width: "100%",
            maxWidth: 1120,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            opacity: stackPop,
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 18, color: PM_COLORS.bg, letterSpacing: "0.08em" }}>
            DAILY STACK · 01 + 02 + 03
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 16,
              width: "100%",
              height: isPortrait ? 440 : 340,
              overflow: "hidden",
              maskImage: "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
              WebkitMaskImage: "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
            }}
          >
            {[
              { dir: scrollUp, items: ["01 · FUEL", "Protein", "Millets", "3L Water"] },
              { dir: scrollDown, items: ["02 · FLOW", "3x Weights", "30m Walk", "Rinse"] },
              { dir: scrollUp, items: ["03 · REPAIR", "7–8h Sleep", "Collagen", "Hair"] },
            ].map((col, cIdx) => (
              <div key={cIdx} style={{ display: "flex", flexDirection: "column", gap: 14, transform: `translateY(${col.dir}px)` }}>
                {[...col.items, ...col.items].map((txt, idx) => (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: idx % 4 === 0 ? PM_COLORS.ink : PM_COLORS.bg,
                      color: idx % 4 === 0 ? PM_COLORS.bg : PM_COLORS.ink,
                      borderRadius: 18,
                      padding: "24px 16px",
                      textAlign: "center",
                      fontFamily: FONT_SANS,
                      fontWeight: 800,
                      fontSize: isPortrait ? 24 : 26,
                    }}
                  >
                    {txt}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Part B: Clean Swiss Gallery White Outro */}
      {cutToOutro && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 26,
            transform: `scale(${0.9 + 0.1 * outroPop})`,
            opacity: outroPop,
            textAlign: "center",
          }}
        >
          <div
            style={{
              backgroundColor: PM_COLORS.orange,
              color: PM_COLORS.bg,
              borderRadius: 999,
              padding: "10px 26px",
              fontFamily: FONT_ORBITRON,
              fontWeight: 900,
              fontSize: 22,
              boxShadow: SHADOWS.orangeGlow,
            }}
          >
            ▶ SYSTEM PRO
          </div>

          <div
            style={{
              fontFamily: FONT_SANS,
              fontWeight: 800,
              fontSize: isPortrait ? 60 : 72,
              letterSpacing: "-0.035em",
              color: PM_COLORS.ink,
            }}
          >
            Your turn to <span style={{ color: PM_COLORS.orange }}>rebuild.</span>
          </div>

          <div
            style={{
              backgroundColor: PM_COLORS.ink,
              color: PM_COLORS.bg,
              borderRadius: 999,
              padding: "16px 36px",
              fontFamily: FONT_SANS,
              fontWeight: 700,
              fontSize: 25,
            }}
          >
            Save this blueprint ↗
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
