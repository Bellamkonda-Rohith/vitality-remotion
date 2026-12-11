import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, SHADOWS } from "../styles/tokens";
import { fontSans } from "../styles/fonts";
import { GrainOverlay } from "../components/GrainOverlay";
import beatTimings from "../data/beatTimings.json";

const ARC_BADGES = [
  { label: "Protein", sub: "Keratin", angle: -52 },
  { label: "Fiber", sub: "Clear Skin", angle: -18 },
  { label: "Zinc", sub: "Scalp Oil", angle: 18 },
  { label: "3L Water", sub: "Cell Flush", angle: 52 },
];

export const Scene03: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isPortrait = height > width;
  const cues = beatTimings.scenes[2].cues;

  // Part A: Dotted Arc Dial (0 .. cues.protein - 6)
  // Part B: Navy Wipe + Shradha's 2.5D Exploded Plate (cues.protein - 6 .. end)
  const switchFrame = Math.max(54, cues.protein - 8);
  const isPartB = frame >= switchFrame;

  const arcRotate = interpolate(frame, [0, switchFrame], [24, -24], { extrapolateRight: "clamp" });
  const wipeProgress = spring({ frame: Math.max(0, frame - switchFrame), fps, config: { damping: 20, stiffness: 150 } });

  const pPop = spring({ frame: Math.max(0, frame - cues.protein), fps, config: { damping: 16, stiffness: 220 } });
  const fPop = spring({ frame: Math.max(0, frame - cues.fiber), fps, config: { damping: 16, stiffness: 220 } });
  const zPop = spring({ frame: Math.max(0, frame - cues.zinc), fps, config: { damping: 16, stiffness: 220 } });
  const wPop = spring({ frame: Math.max(0, frame - cues.water), fps, config: { damping: 16, stiffness: 220 } });

  const layers = [
    {
      label: "3L WATER",
      sub: "Cellular Flush",
      color: COLORS.primaryBlue,
      pop: wPop,
      yOffset: -195,
      side: "right" as const,
    },
    {
      label: "HEALTHY FATS + ZINC",
      sub: "Scalp Strength",
      color: COLORS.amber,
      pop: zPop,
      yOffset: -115,
      side: "left" as const,
    },
    {
      label: "MILLETS & FIBER",
      sub: "Steady Glucose · Clear Skin",
      color: COLORS.emerald,
      pop: fPop,
      yOffset: -35,
      side: "right" as const,
    },
    {
      label: "DAILY PROTEIN",
      sub: "Hair Keratin",
      color: COLORS.deepNavy,
      pop: pPop,
      yOffset: 45,
      side: "left" as const,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.lightCanvas,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Part A: Aryan's Semicircular Dotted Arc Dial */}
      {!isPartB && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            padding: isPortrait ? "0 40px 180px" : "0 80px 80px",
          }}
        >
          <div
            style={{
              fontFamily: fontSans,
              fontWeight: 700,
              fontSize: isPortrait ? 48 : 56,
              color: COLORS.ink,
              letterSpacing: "-0.03em",
              marginBottom: 24,
            }}
          >
            Pillar 01 · <span style={{ color: COLORS.primaryBlue }}>Daily Fuel</span>
          </div>

          <div style={{ position: "relative", width: 680, height: 340, display: "flex", justifyContent: "center" }}>
            <svg width="680" height="340" viewBox="0 0 680 340" style={{ overflow: "visible" }}>
              <path
                d="M 60 320 A 280 280 0 0 1 620 320"
                fill="none"
                stroke={COLORS.inkMuted}
                strokeWidth="2.5"
                strokeDasharray="6 10"
                opacity="0.45"
              />
            </svg>
            {ARC_BADGES.map((b, idx) => {
              const rad = ((b.angle + arcRotate - 90) * Math.PI) / 180;
              const cx = 340 + Math.cos(rad) * 280;
              const cy = 320 + Math.sin(rad) * 280;
              const isCenter = Math.abs(b.angle + arcRotate) < 22;
              return (
                <div
                  key={b.label}
                  style={{
                    position: "absolute",
                    left: cx - 72,
                    top: cy - 36,
                    width: 144,
                    padding: "12px 10px",
                    borderRadius: 16,
                    backgroundColor: isCenter ? COLORS.primaryBlue : COLORS.white,
                    color: isCenter ? COLORS.white : COLORS.ink,
                    border: `1.5px solid ${isCenter ? COLORS.primaryBlue : COLORS.borderSubtle}`,
                    boxShadow: SHADOWS.card,
                    textAlign: "center",
                    fontFamily: fontSans,
                    transform: `scale(${isCenter ? 1.14 : 0.92})`,
                  }}
                >
                  <div style={{ fontWeight: 800, fontSize: 20 }}>{b.label}</div>
                  <div style={{ fontWeight: 500, fontSize: 14, opacity: 0.8 }}>{b.sub}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Part B: Deep Navy Vertical Wipe + Shradha's 2.5D Isometric Exploded Healthy Plate */}
      {isPartB && (
        <AbsoluteFill
          style={{
            backgroundColor: COLORS.lightCanvas,
            padding: isPortrait ? "90px 44px 250px" : "60px 80px 130px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Top Navy Header Wipe Bar */}
          <div
            style={{
              width: `${wipeProgress * 100}%`,
              backgroundColor: COLORS.deepNavy,
              borderRadius: 20,
              padding: "18px 32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              boxShadow: SHADOWS.card,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                backgroundColor: COLORS.primaryBlue,
                color: COLORS.white,
                borderRadius: 999,
                padding: "8px 22px",
                fontFamily: fontSans,
                fontWeight: 800,
                fontSize: 22,
                letterSpacing: "0.06em",
              }}
            >
              01 · FUEL
            </div>
            <div
              style={{
                fontFamily: fontSans,
                fontWeight: 700,
                fontSize: isPortrait ? 26 : 30,
                color: COLORS.white,
              }}
            >
              Skin · Hair · Body Plate
            </div>
          </div>

          {/* 2.5D Isometric Table + Exploding Nutrition Layers */}
          <div
            style={{
              position: "relative",
              width: isPortrait ? 860 : 1120,
              height: isPortrait ? 780 : 540,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Isometric Grid Base */}
            <div
              style={{
                position: "absolute",
                bottom: 50,
                width: isPortrait ? 660 : 760,
                height: 220,
                backgroundColor: COLORS.white,
                border: `2px solid ${COLORS.borderSubtle}`,
                borderRadius: 28,
                boxShadow: SHADOWS.card,
                transform: "perspective(900px) rotateX(58deg)",
                backgroundImage:
                  "linear-gradient(to right, #E2E8F0 1px, transparent 1px), linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />

            {/* Exploded Plate Discs + Angled Figma Pointer Tags */}
            {layers.map((layer) => {
              const lift = layer.pop * layer.yOffset;
              return (
                <div
                  key={layer.label}
                  style={{
                    position: "absolute",
                    bottom: 150 - lift,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: layer.pop,
                    transform: `scale(${0.8 + 0.2 * layer.pop})`,
                  }}
                >
                  {/* 2.5D Isometric Disc */}
                  <div
                    style={{
                      width: isPortrait ? 280 : 320,
                      height: 68,
                      borderRadius: "50%",
                      backgroundColor: layer.color,
                      border: "4px solid #FFFFFF",
                      boxShadow: "0 14px 28px rgba(15, 23, 42, 0.16)",
                    }}
                  />

                  {/* Shradha-style Angled Figma Pointer Tag */}
                  <div
                    style={{
                      position: "absolute",
                      [layer.side === "left" ? "right" : "left"]: isPortrait ? 305 : 350,
                      backgroundColor: layer.color,
                      color: COLORS.white,
                      borderRadius: 999,
                      padding: "12px 24px",
                      boxShadow: SHADOWS.card,
                      fontFamily: fontSans,
                      whiteSpace: "nowrap",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <span style={{ fontWeight: 800, fontSize: 20, letterSpacing: "0.04em" }}>
                      {layer.label}
                    </span>
                    <span style={{ fontWeight: 500, fontSize: 15, opacity: 0.9 }}>{layer.sub}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      <GrainOverlay opacity={0.04} />
    </AbsoluteFill>
  );
};
