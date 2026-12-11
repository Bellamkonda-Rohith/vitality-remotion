import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

interface BlurWordRevealProps {
  words: string[];
  startFrame: number;
  stagger?: number;
  highlightWord?: string;
  highlightColor?: string;
  baseColor?: string;
  dimLeadCount?: number;
  fontSize?: number;
  serifFont?: string;
  sansFont?: string;
  center?: boolean;
}

export const BlurWordReveal: React.FC<BlurWordRevealProps> = ({
  words,
  startFrame,
  stagger = 4,
  highlightWord,
  highlightColor = "#2E5BFF",
  baseColor = "#0F172A",
  dimLeadCount = 0,
  fontSize = 54,
  serifFont,
  sansFont,
  center = true,
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: center ? "center" : "flex-start",
        gap: "12px 16px",
        lineHeight: 1.12,
      }}
    >
      {words.map((w, i) => {
        const wStart = startFrame + i * stagger;
        const prog = interpolate(frame, [wStart, wStart + 8], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const blur = (1 - prog) * 10;
        const isHero = highlightWord && w.toLowerCase().includes(highlightWord.toLowerCase());
        const isDim = i < dimLeadCount;

        return (
          <span
            key={`${w}-${i}`}
            style={{
              fontFamily: isHero && serifFont ? serifFont : sansFont,
              fontStyle: isHero ? "italic" : "normal",
              fontWeight: isHero ? 400 : 700,
              fontSize: isHero ? fontSize * 1.12 : fontSize,
              letterSpacing: isHero ? "-0.01em" : "-0.03em",
              color: isHero ? highlightColor : baseColor,
              opacity: prog * (isDim ? 0.52 : 1),
              filter: `blur(${blur}px)`,
              transform: `translateY(${(1 - prog) * 14}px)`,
              display: "inline-block",
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};
