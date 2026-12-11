import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, SHADOWS } from "../styles/tokens";
import { fontSans } from "../styles/fonts";
import { FigmaBox } from "../components/FigmaBox";
import { GrainOverlay } from "../components/GrainOverlay";
import beatTimings from "../data/beatTimings.json";

const WHEEL_WORDS = ["Strength", "Blood Flow", "Posture", "Oxygen", "Sweat-Cleanse"];

export const Scene04: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isPortrait = height > width;
  const cues = beatTimings.scenes[3].cues;

  const switchFrame = Math.max(54, cues.weights - 8);
  const isPartB = frame >= switchFrame;

  // Scroll wheel so "Blood Flow" lands dead-center around cues.flowStart
  const wheelOffset = interpolate(frame, [0, switchFrame], [90, -140], { extrapolateRight: "clamp" });

  const wPop = spring({ frame: Math.max(0, frame - cues.weights), fps, config: { damping: 16, stiffness: 220 } });
  const kPop = spring({ frame: Math.max(0, frame - cues.walk), fps, config: { damping: 16, stiffness: 220 } });
  const rPop = spring({ frame: Math.max(0, frame - cues.rinse), fps, config: { damping: 16, stiffness: 220 } });

  // Mukesh-style glowing Bezier S-curve draw-on across the 3 exercise beats
  const curveDraw = interpolate(
    frame,
    [cues.weights, cues.rinse + 20],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const rows = [
    { title: "3x / wk Resistance", sub: "Builds lean muscle & hormone balance", pop: wPop },
    { title: "30m Daily Brisk Walk", sub: "Boosts oxygen & scalp circulation", pop: kPop },
    { title: "Post-Sweat Face Rinse", sub: "Prevents clogged pores & breakouts", pop: rPop },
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
      {/* Part A: Aryan's Vertical Scrolling Typography Wheel with Figma Box */}
      {!isPartB && (
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 600,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            paddingBottom: isPortrait ? 120 : 40,
          }}
        >
          {/* Flanking Dotted Arcs */}
          <svg
            width={isPortrait ? 760 : 980}
            height="460"
            viewBox="0 0 900 460"
            style={{ position: "absolute", pointerEvents: "none", opacity: 0.35 }}
          >
            <path d="M 140 40 A 260 260 0 0 0 140 420" fill="none" stroke={COLORS.inkMuted} strokeWidth="2.5" strokeDasharray="6 10" />
            <path d="M 760 40 A 260 260 0 0 1 760 420" fill="none" stroke={COLORS.inkMuted} strokeWidth="2.5" strokeDasharray="6 10" />
          </svg>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
            {WHEEL_WORDS.map((word, idx) => {
              const yPos = (idx - 1.5) * 92 + wheelOffset;
              const dist = Math.abs(yPos);
              const isCenter = dist < 48;
              const blurPx = isCenter ? 0 : Math.min(8, dist / 24);
              const opacity = isCenter ? 1 : Math.max(0.22, 1 - dist / 260);

              const content = (
                <div
                  style={{
                    fontFamily: fontSans,
                    fontWeight: 800,
                    fontSize: isPortrait ? 52 : 62,
                    letterSpacing: "-0.03em",
                    color: isCenter ? COLORS.primaryBlue : COLORS.ink,
                    filter: `blur(${blurPx}px)`,
                    opacity,
                    padding: "6px 24px",
                  }}
                >
                  {word}
                </div>
              );

              return (
                <div key={word} style={{ transform: `translateY(${wheelOffset * 0.25}px)` }}>
                  {isCenter ? <FigmaBox color={COLORS.primaryBlue} padding={10}>{content}</FigmaBox> : content}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Part B: 02 · FLOW Tracker + Mukesh's Glowing Keyframe Bezier S-Curve */}
      {isPartB && (
        <AbsoluteFill
          style={{
            backgroundColor: COLORS.lightCanvas,
            padding: isPortrait ? "90px 44px 250px" : "60px 80px 130px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Navy Header */}
          <div
            style={{
              width: "100%",
              maxWidth: 1180,
              backgroundColor: COLORS.deepNavy,
              borderRadius: 20,
              padding: "18px 32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              boxShadow: SHADOWS.card,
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
              02 · FLOW
            </div>
            <div style={{ fontFamily: fontSans, fontWeight: 700, fontSize: isPortrait ? 26 : 30, color: COLORS.white }}>
              Circulation &amp; Strength
            </div>
          </div>

          <div
            style={{
              width: "100%",
              maxWidth: 1180,
              display: "flex",
              flexDirection: isPortrait ? "column" : "row",
              gap: 28,
              alignItems: "stretch",
            }}
          >
            {/* Minimalist 3-Row Keyframe Tracker */}
            <div
              style={{
                flex: 1.2,
                backgroundColor: COLORS.white,
                border: `1px solid ${COLORS.borderSubtle}`,
                borderRadius: 24,
                padding: 28,
                boxShadow: SHADOWS.card,
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              {rows.map((r) => (
                <div
                  key={r.title}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                    padding: "16px 20px",
                    borderRadius: 16,
                    backgroundColor: r.pop > 0.5 ? COLORS.periwinkleTint : COLORS.lightCanvas,
                    border: `1.5px solid ${r.pop > 0.5 ? COLORS.primaryBlue : COLORS.borderSubtle}`,
                    transform: `translateX(${(1 - r.pop) * 26}px)`,
                    opacity: 0.35 + 0.65 * r.pop,
                  }}
                >
                  {/* Keyframe Diamond */}
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      transform: "rotate(45deg)",
                      backgroundColor: r.pop > 0.5 ? COLORS.primaryBlue : COLORS.borderSubtle,
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ fontFamily: fontSans }}>
                    <div style={{ fontWeight: 800, fontSize: 25, color: COLORS.ink }}>{r.title}</div>
                    <div style={{ fontWeight: 500, fontSize: 18, color: COLORS.inkMuted }}>{r.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Mukesh-style Keyframe-Diamond Bezier S-Curve Card */}
            <div
              style={{
                flex: 1,
                backgroundColor: COLORS.deepNavy,
                borderRadius: 24,
                padding: 28,
                boxShadow: SHADOWS.card,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: isPortrait ? 300 : 360,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: fontSans, fontWeight: 700, fontSize: 20, color: "#93C5FD" }}>
                  CIRCULATION CURVE
                </span>
                <span style={{ fontFamily: fontSans, fontWeight: 800, fontSize: 20, color: "#FACC15" }}>
                  +{Math.round(curveDraw * 100)}%
                </span>
              </div>

              <svg width="100%" height="200" viewBox="0 0 400 200" style={{ overflow: "visible" }}>
                <line x1="20" y1="170" x2="380" y2="170" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
                <line x1="20" y1="30" x2="380" y2="30" stroke="rgba(255,255,255,0.18)" strokeDasharray="4 6" strokeWidth="1.5" />
                <path
                  d="M 24 166 C 140 166, 220 34, 376 34"
                  fill="none"
                  stroke="#FACC15"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray="460"
                  strokeDashoffset={460 * (1 - curveDraw)}
                  style={{ filter: "drop-shadow(0 0 12px rgba(250, 204, 21, 0.75))" }}
                />
                {/* Start & End Keyframe Diamonds */}
                <rect x="17" y="159" width="14" height="14" transform="rotate(45 24 166)" fill="#FFFFFF" />
                {curveDraw > 0.9 && (
                  <rect x="369" y="27" width="14" height="14" transform="rotate(45 376 34)" fill="#FACC15" />
                )}
              </svg>
            </div>
          </div>
        </AbsoluteFill>
      )}

      <GrainOverlay opacity={0.04} />
    </AbsoluteFill>
  );
};
