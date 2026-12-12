import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { RISO_COLORS } from "../styles/tokens";
import { FONT_SPACE_MONO } from "../styles/fonts";
import { RisoPaperCanvas, FigmaPointerTag } from "../components/RisoPaperCanvas";
import { RisoHeadline } from "../components/RisoHeadline";
import { RisoCursor, RisoRibbonWipe } from "../components/RisoFX";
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

  const slices = [
    { top: 0, bottom: 68, lift: -pPop * 26 },
    { top: 31, bottom: 49, lift: -fPop * 16 },
    { top: 49, bottom: 34, lift: -wPop * 8 },
    { top: 65, bottom: 0, lift: 0 },
  ];

  // Animated Figma cursor visiting each pointer tag on its exact spoken cue
  const cursorWaypoints = [
    { frame: Math.max(0, cues.protein - 18), x: 960, y: 420 },
    { frame: cues.protein, x: 1440, y: 155 },
    { frame: cues.fiber, x: 420, y: 290 },
    { frame: cues.zinc, x: 420, y: 490 },
    { frame: cues.water, x: 1440, y: 510 },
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
          <RisoHeadline text="POWER BOWL" startFrame={4} fontSize={174} />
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

          <RisoCursor waypoints={cursorWaypoints} />
        </div>
      </AbsoluteFill>
      <RisoRibbonWipe durationFrames={s3.durationFrames} color={RISO_COLORS.coral} />
    </RisoPaperCanvas>
  );
};
