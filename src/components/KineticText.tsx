import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_SANS } from "../styles/fonts";

interface KineticTextProps {
  text: string;
  startFrame: number;
  stagger?: number;
  fontSize?: number;
  color?: string;
  highlightWord?: string;
  highlightColor?: string;
  fontFamily?: string;
  letterSpacing?: string;
  center?: boolean;
}

export const KineticText: React.FC<KineticTextProps> = ({
  text,
  startFrame,
  stagger = 1.4,
  fontSize = 68,
  color = "#111111",
  highlightWord,
  highlightColor = "#F97316",
  fontFamily = FONT_SANS,
  letterSpacing = "-0.035em",
  center = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");
  let charIndex = 0;

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: center ? "center" : "flex-start",
        gap: "0px 18px",
        lineHeight: 1.04,
      }}
    >
      {words.map((word, wIdx) => {
        const isHero =
          highlightWord && word.toLowerCase().replace(/[^a-z0-9]/g, "") === highlightWord.toLowerCase();
        return (
          <span key={`${word}-${wIdx}`} style={{ display: "inline-flex", overflow: "hidden", paddingBottom: 6 }}>
            {word.split("").map((ch, cIdx) => {
              const idx = charIndex++;
              const prog = spring({
                frame: Math.max(0, frame - (startFrame + idx * stagger)),
                fps,
                config: { damping: 13, stiffness: 260, mass: 0.6 },
              });
              const y = (1 - prog) * 58;
              const rot = (1 - prog) * 18;
              return (
                <span
                  key={`${wIdx}-${cIdx}`}
                  style={{
                    display: "inline-block",
                    fontFamily,
                    fontWeight: 800,
                    fontSize,
                    letterSpacing,
                    color: isHero ? highlightColor : color,
                    transform: `translateY(${y}px) rotateX(${rot}deg)`,
                    opacity: Math.min(1, prog * 1.4),
                  }}
                >
                  {ch}
                </span>
              );
            })}
          </span>
        );
      })}
    </div>
  );
};
