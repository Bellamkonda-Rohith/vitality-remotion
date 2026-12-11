import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { PM_COLORS } from "../styles/tokens";
import { FONT_SANS } from "../styles/fonts";
import captionsData from "../data/captions.json";
import beatTimings from "../data/beatTimings.json";

interface WordTiming {
  word: string;
  startSec: number;
  endSec: number;
}

interface CaptionPhrase {
  startSec: number;
  endSec: number;
  words: WordTiming[];
}

export const CaptionOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;
  const isVertical = height > width;

  const s1 = beatTimings.scenes[0];
  const s4 = beatTimings.scenes[3];
  const s6 = beatTimings.scenes[5];

  const s1LightStart = s1.cues.skin;
  const s6LightStart = s6.startFrame + Math.max(76, (s6.cues?.rebuild ?? 91) - 6);

  // Dark mode for Scene 1 Part A, Scene 4, Scene 5, and Scene 6 Part A (Signal Orange stage)
  const isDarkMode =
    frame < s1LightStart || (frame >= s4.startFrame && frame < s6LightStart);

  const active = (captionsData as CaptionPhrase[]).find(
    (p) => t >= p.startSec && t <= p.endSec
  );

  if (!active) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: isVertical ? 140 : 54,
        display: "flex",
        justifyContent: "center",
        padding: "0 48px",
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      <div
        style={{
          background: isDarkMode ? "rgba(7, 7, 8, 0.82)" : "rgba(255, 255, 255, 0.88)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          border: `1.5px solid ${isDarkMode ? "rgba(255, 107, 0, 0.48)" : "rgba(7, 7, 8, 0.12)"}`,
          boxShadow: isDarkMode
            ? "0 14px 36px rgba(0, 0, 0, 0.55)"
            : "0 14px 36px rgba(7, 7, 8, 0.10)",
          borderRadius: 16,
          padding: isVertical ? "14px 26px" : "12px 28px",
          maxWidth: isVertical ? 940 : 1200,
          textAlign: "center",
          fontFamily: FONT_SANS,
          fontSize: isVertical ? 36 : 31,
          fontWeight: 700,
          lineHeight: 1.3,
          letterSpacing: "-0.02em",
        }}
      >
        {active.words.map((w, idx) => {
          const isCurrent = t >= w.startSec && t <= w.endSec;
          return (
            <span
              key={idx}
              style={{
                color: isCurrent
                  ? isDarkMode
                    ? PM_COLORS.orangeGlow
                    : PM_COLORS.orange
                  : isDarkMode
                    ? PM_COLORS.bg
                    : PM_COLORS.ink,
                textShadow: isCurrent && isDarkMode ? "0 0 14px rgba(255, 138, 61, 0.65)" : undefined,
                marginRight: idx < active.words.length - 1 ? 8 : 0,
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
