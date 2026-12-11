import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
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
        {/* Giant Compressed Black Display Headline matching POWER BOWL */}
        <div style={{ width: "100%", textAlign: "center" }}>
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

        {/* Left Index Subtitle */}
        <div
          style={{
            position: "absolute",
            left: 110,
            top: 230,
            fontFamily: FONT_BRICOLAGE_FALLBACK,
          }}
        >
          <div
            style={{
              fontFamily: FONT_SPACE_MONO,
              fontWeight: 700,
              fontSize: 20,
              lineHeight: 1.3,
              color: RISO_COLORS.ink,
            }}
          >
            THE 2.5D EXPLODED DAILY FUEL
            <br />
            ASSEMBLY // SYSTEM 01
          </div>
        </div>

        {/* Centerpiece: 2.5D Isometric Exploded Torn-Paper Meal Bowl */}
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
          {/* Halftone Floor Shadow */}
          <div
            style={{
              position: "absolute",
              bottom: 18,
              width: 390,
              height: 54,
              borderRadius: "50%",
              backgroundImage: `radial-gradient(${RISO_COLORS.ink} 2px, transparent 2px)`,
              backgroundSize: "7px 7px",
              opacity: 0.45,
            }}
          />

          {/* Base Ceramic Bowl + Quinoa/Millets */}
          <svg
            width="420"
            height="220"
            viewBox="0 0 420 220"
            style={{ position: "absolute", bottom: 26, zIndex: 2 }}
          >
            <path
              d="M 40 60 Q 210 10 380 60 L 340 165 Q 210 210 80 165 Z"
              fill={RISO_COLORS.paperWhite}
              stroke={RISO_COLORS.ink}
              strokeWidth="4"
            />
            <ellipse cx="210" cy="62" rx="170" ry="44" fill="#E7DFD1" stroke={RISO_COLORS.ink} strokeWidth="4" />
            {/* Millets & Seeds Texture */}
            <ellipse cx="210" cy="64" rx="146" ry="30" fill="#D4B483" stroke={RISO_COLORS.ink} strokeWidth="2.5" />
          </svg>

          {/* Layer 1: Hydration (Cucumbers & Watermelon) */}
          <div
            style={{
              position: "absolute",
              bottom: 145 + wPop * 28,
              zIndex: 3,
              transform: `scale(${0.85 + 0.15 * wPop})`,
            }}
          >
            <svg width="360" height="100" viewBox="0 0 360 100">
              <ellipse cx="180" cy="54" rx="158" ry="36" fill={RISO_COLORS.paperWhite} stroke={RISO_COLORS.ink} strokeWidth="3.5" strokeDasharray="10 4" />
              <circle cx="110" cy="48" r="24" fill="#86EFAC" stroke={RISO_COLORS.ink} strokeWidth="3" />
              <circle cx="155" cy="54" r="22" fill="#4ADE80" stroke={RISO_COLORS.ink} strokeWidth="3" />
              <path d="M 205 62 Q 235 20 265 62 Z" fill="#FB7185" stroke={RISO_COLORS.ink} strokeWidth="3" />
              <path d="M 245 58 Q 275 18 305 58 Z" fill="#F43F5E" stroke={RISO_COLORS.ink} strokeWidth="3" />
            </svg>
          </div>

          {/* Layer 2: Fiber & Zinc (Sweet Potato, Kale, Chickpeas) */}
          <div
            style={{
              position: "absolute",
              bottom: 245 + fPop * 42,
              zIndex: 4,
              transform: `scale(${0.85 + 0.15 * fPop})`,
            }}
          >
            <svg width="370" height="105" viewBox="0 0 370 105">
              <ellipse cx="185" cy="56" rx="162" ry="38" fill={RISO_COLORS.paperWhite} stroke={RISO_COLORS.ink} strokeWidth="3.5" strokeDasharray="12 4" />
              <ellipse cx="115" cy="54" rx="34" ry="18" fill="#A855F7" stroke={RISO_COLORS.ink} strokeWidth="3" />
              <polygon points="160,64 190,26 225,62" fill="#FB923C" stroke={RISO_COLORS.ink} strokeWidth="3" />
              <circle cx="255" cy="48" r="26" fill="#15803D" stroke={RISO_COLORS.ink} strokeWidth="3" />
              <circle cx="295" cy="58" r="10" fill="#FBBF24" stroke={RISO_COLORS.ink} strokeWidth="2.5" />
            </svg>
          </div>

          {/* Layer 3: Protein (Salmon, Chicken, Eggs & Avocado) */}
          <div
            style={{
              position: "absolute",
              bottom: 355 + pPop * 56,
              zIndex: 5,
              transform: `scale(${0.85 + 0.15 * pPop})`,
            }}
          >
            <svg width="360" height="120" viewBox="0 0 360 120">
              <ellipse cx="180" cy="68" rx="154" ry="36" fill={RISO_COLORS.paperWhite} stroke={RISO_COLORS.ink} strokeWidth="3.5" strokeDasharray="10 4" />
              <rect x="85" y="42" width="56" height="32" rx="8" fill="#FDBA74" stroke={RISO_COLORS.ink} strokeWidth="3" />
              <rect x="195" y="38" width="52" height="36" rx="6" fill="#FB7185" stroke={RISO_COLORS.ink} strokeWidth="3" />
              <ellipse cx="155" cy="30" rx="22" ry="16" fill="#FFFFFF" stroke={RISO_COLORS.ink} strokeWidth="3" />
              <circle cx="155" cy="30" r="8" fill="#FACC15" stroke={RISO_COLORS.ink} strokeWidth="2" />
              <path d="M 255 48 Q 280 14 295 48 Z" fill="#A3E635" stroke={RISO_COLORS.ink} strokeWidth="3" />
            </svg>
          </div>

          {/* Angled Figma Pointer Tags Synced to Exact Word Cues */}
          <div style={{ position: "absolute", right: 110, top: 75, zIndex: 8 }}>
            <FigmaPointerTag label="PROTEIN" sub="+34g KERATIN" color="coral" side="right" pop={pPop} />
          </div>
          <div style={{ position: "absolute", left: 120, top: 235, zIndex: 8 }}>
            <FigmaPointerTag label="FIBER" sub="+12g CLEAR SKIN" color="lime" side="left" pop={fPop} />
          </div>
          <div style={{ position: "absolute", left: 120, bottom: 130, zIndex: 8 }}>
            <FigmaPointerTag label="ZINC + FATS" sub="SCALP STRENGTH" color="lime" side="left" pop={zPop} />
          </div>
          <div style={{ position: "absolute", right: 110, bottom: 105, zIndex: 8 }}>
            <FigmaPointerTag label="HYDRATION" sub="3L DAILY WATER" color="coral" side="right" pop={wPop} />
          </div>
        </div>
      </AbsoluteFill>
    </RisoPaperCanvas>
  );
};

const FONT_BRICOLAGE_FALLBACK = "sans-serif";
