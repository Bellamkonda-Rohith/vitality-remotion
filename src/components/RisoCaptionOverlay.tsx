import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { RISO_COLORS } from "../styles/tokens";
import { FONT_BRICOLAGE } from "../styles/fonts";
import captionsData from "../data/captions.json";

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

export const RisoCaptionOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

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
        bottom: 44,
        display: "flex",
        justifyContent: "center",
        padding: "0 120px",
        pointerEvents: "none",
        zIndex: 60,
      }}
    >
      <div
        style={{
          backgroundColor: RISO_COLORS.ink,
          border: `2px solid ${RISO_COLORS.cream}`,
          boxShadow: "5px 5px 0px rgba(17, 17, 17, 0.25)",
          borderRadius: 12,
          padding: "10px 26px",
          textAlign: "center",
          fontFamily: FONT_BRICOLAGE,
          fontSize: 30,
          fontWeight: 800,
          lineHeight: 1.28,
        }}
      >
        {active.words.map((w, idx) => {
          const isCurrent = t >= w.startSec && t <= w.endSec;
          return (
            <span
              key={idx}
              style={{
                color: isCurrent ? RISO_COLORS.lime : RISO_COLORS.cream,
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
