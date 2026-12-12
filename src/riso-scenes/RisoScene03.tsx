import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { RISO_COLORS } from "../styles/tokens";
import { FONT_ANTON, FONT_SPACE_MONO } from "../styles/fonts";
import { RisoPaperCanvas, FigmaPointerTag } from "../components/RisoPaperCanvas";
import beatTimings from "../data/beatTimings.json";

export const RisoScene03: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s3 = beatTimings.scenes[2];
  const cues = s3.cues;

  const camScale = interpolate(frame, [0, s3.durationFrames], [1.0, 1.03]);

  const pPop = spring({ frame: Math.max(0, frame - cues.protein), fps, config: { damping: 14, stiffness: 230 } });
  const fPop = spring({ frame: Math.max(0, frame - cues.fiber), fps, config: { damping: 14, stiffness: 230 } });
  const zPop = spring({ frame: Math.max(0, frame - cues.zinc), fps, config: { damping: 14, stiffness: 230 } });
  const wPop = spring({ frame: Math.max(0, frame - cues.water), fps, config: { damping: 14, stiffness: 230 } });

  // 4 horizontal clip-path slices of bowl_hero.jpg so the real illustration explodes in 2.5D on cue
  const slices = [
    { top: 0, bottom: 68, lift: -pPop * 26 }, // Protein (avocado, salmon, egg)
    { top: 31, bottom: 49, lift: -fPop * 16 }, // Fiber & Zinc (cabbage, sweet potato, kale)
    { top: 49, bottom: 34, lift: -wPop * 8 }, // Hydration (cucumber, watermelon)
    { top: 65, bottom: 0, lift: 0 }, // Base ceramic bowl
  ];

  return (
    <RisoPaperCanvas>
      <AbsoluteFill
        style={{
          padding: "28px 110px 115px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          transform: `scale(${camScale})`,
        }}
      >
        <div style={{ width: "100%", textAlign: "center", zIndex: 10 }}>
          <div
            style={{
              fontFamily: FONT_ANTON,
              fontSize: 176,
              lineHeight: 0.88,
              letterSpacing: "0.01em",
              color: RISO_COLORS.ink,
            }}
          >
            POWER BOWL
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: 110,
            top: 230,
            fontFamily: FONT_SPACE_MONO,
            fontWeight: 700,
            fontSize: 20,
            lineHeight: 1.3,
            color: RISO_COLORS.ink,
            zIndex: 10,
          }}
        >
          THE 2.5D EXPLODED DAILY FUEL
          <br />
          ASSEMBLY // SYSTEM 01
        </div>

        {/* Centerpiece: Exploding AI-Illustrated Risograph Power Bowl */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 620,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {slices.map((s, idx) => (
            <div
              key={idx}
              style={{
                position: "absolute",
                width: 980,
                height: 551,
                transform: `translateY(${s.lift}px)`,
                clipPath: `inset(${s.top}% 0% ${s.bottom}% 0%)`,
                mixBlendMode: "multiply",
              }}
            >
              <Img
                src={staticFile("riso-art/bowl_hero.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
          ))}

          {/* Angled Figma Pointer Tags Synced to Exact Word Cues */}
          <div style={{ position: "absolute", right: 110, top: 85, zIndex: 12 }}>
            <FigmaPointerTag label="PROTEIN" sub="+34g KERATIN" color="coral" side="right" pop={pPop} />
          </div>
          <div style={{ position: "absolute", left: 115, top: 240, zIndex: 12 }}>
            <FigmaPointerTag label="FIBER" sub="+12g CLEAR SKIN" color="lime" side="left" pop={fPop} />
          </div>
          <div style={{ position: "absolute", left: 115, bottom: 125, zIndex: 12 }}>
            <FigmaPointerTag label="ZINC + FATS" sub="SCALP STRENGTH" color="lime" side="left" pop={zPop} />
          </div>
          <div style={{ position: "absolute", right: 110, bottom: 105, zIndex: 12 }}>
            <FigmaPointerTag label="HYDRATION" sub="3L DAILY WATER" color="coral" side="right" pop={wPop} />
          </div>
        </div>
      </AbsoluteFill>
    </RisoPaperCanvas>
  );
};
