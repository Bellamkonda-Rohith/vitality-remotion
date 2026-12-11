import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PM_COLORS, SHADOWS } from "../styles/tokens";
import { FONT_MONO, FONT_SANS } from "../styles/fonts";
import beatTimings from "../data/beatTimings.json";

export const PMScene02: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isPortrait = height > width;
  const cues = beatTimings.scenes[1].cues;

  const sugarPop = spring({ frame: Math.max(0, frame - cues.sugar), fps, config: { damping: 15, stiffness: 240 } });
  const sitPop = spring({ frame: Math.max(0, frame - cues.sitting), fps, config: { damping: 15, stiffness: 240 } });
  const crashPop = spring({ frame: Math.max(0, frame - cues.skinBreak), fps, config: { damping: 16, stiffness: 220 } });
  const pulse = frame >= cues.energy ? 1 + Math.sin((frame - cues.energy) * 0.45) * 0.03 : 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PM_COLORS.surface,
        justifyContent: "center",
        alignItems: "center",
        padding: isPortrait ? "90px 44px 250px" : "60px 90px 140px",
      }}
    >
      {/* Subtle Swiss Grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(to right, ${PM_COLORS.border} 1px, transparent 1px), linear-gradient(to bottom, ${PM_COLORS.border} 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          opacity: 0.7,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          width: "100%",
          maxWidth: 1020,
          display: "flex",
          flexDirection: "column",
          gap: 24,
          zIndex: 1,
          transform: `scale(${pulse})`,
        }}
      >
        {/* Top OS Window Header */}
        <div
          style={{
            backgroundColor: PM_COLORS.bg,
            border: `2.5px solid ${PM_COLORS.ink}`,
            boxShadow: SHADOWS.brutal,
            borderRadius: 18,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              backgroundColor: PM_COLORS.ink,
              color: PM_COLORS.bg,
              padding: "12px 22px",
              display: "flex",
              justifyContent: "space-between",
              fontFamily: FONT_MONO,
              fontSize: 18,
            }}
          >
            <span>DIAGNOSTIC.EXE</span>
            <span style={{ color: PM_COLORS.orange }}>[ALERT]</span>
          </div>
          <div style={{ padding: "26px 28px" }}>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontWeight: 800,
                fontSize: isPortrait ? 46 : 54,
                letterSpacing: "-0.03em",
                color: PM_COLORS.ink,
              }}
            >
              What&apos;s actually <span style={{ color: PM_COLORS.destructive }}>breaking?</span>
            </div>
          </div>
        </div>

        {/* 2 Neo-Brutalist Trigger Cards */}
        <div
          style={{
            display: "flex",
            flexDirection: isPortrait ? "column" : "row",
            gap: 20,
          }}
        >
          <div
            style={{
              flex: 1,
              backgroundColor: PM_COLORS.orangeWash,
              border: `2.5px solid ${PM_COLORS.ink}`,
              boxShadow: SHADOWS.brutal,
              borderRadius: 18,
              padding: "22px 24px",
              opacity: sugarPop,
              transform: `translateY(${(1 - sugarPop) * 20}px)`,
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: PM_COLORS.orange, fontWeight: 700 }}>
              ERR_01 · FUEL
            </div>
            <div style={{ fontFamily: FONT_SANS, fontWeight: 800, fontSize: 30, color: PM_COLORS.ink, marginTop: 6 }}>
              Sugar Spikes &amp; Low Water
            </div>
          </div>

          <div
            style={{
              flex: 1,
              backgroundColor: "#FEF2F2",
              border: `2.5px solid ${PM_COLORS.ink}`,
              boxShadow: SHADOWS.brutal,
              borderRadius: 18,
              padding: "22px 24px",
              opacity: sitPop,
              transform: `translateY(${(1 - sitPop) * 20}px)`,
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: PM_COLORS.destructive, fontWeight: 700 }}>
              ERR_02 · FLOW
            </div>
            <div style={{ fontFamily: FONT_SANS, fontWeight: 800, fontSize: 30, color: PM_COLORS.ink, marginTop: 6 }}>
              Sitting All Day
            </div>
          </div>
        </div>

        {/* Bottom Crash Strip */}
        <div
          style={{
            backgroundColor: PM_COLORS.ink,
            color: PM_COLORS.bg,
            border: `2.5px solid ${PM_COLORS.ink}`,
            boxShadow: SHADOWS.brutal,
            borderRadius: 18,
            padding: "20px 26px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
            opacity: crashPop,
            transform: `scale(${0.92 + 0.08 * crashPop})`,
          }}
        >
          <span style={{ fontFamily: FONT_MONO, fontSize: 20, color: PM_COLORS.orange }}>
            OUTPUT:
          </span>
          <span style={{ fontFamily: FONT_SANS, fontWeight: 800, fontSize: 26 }}>
            Breakouts · Hair Thinning · Energy Crash
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
