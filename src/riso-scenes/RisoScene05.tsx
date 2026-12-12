import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { RISO_COLORS } from "../styles/tokens";
import { FONT_ANTON, FONT_BRICOLAGE, FONT_SPACE_MONO } from "../styles/fonts";
import { RisoPaperCanvas } from "../components/RisoPaperCanvas";
import { RisoHeadline } from "../components/RisoHeadline";
import { RisoRibbonWipe, getVoiceEnergy } from "../components/RisoFX";
import beatTimings from "../data/beatTimings.json";

export const RisoScene05: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s5 = beatTimings.scenes[4];
  const cues = s5.cues;
  const energy = getVoiceEnergy(s5.startFrame + frame);

  const camScale = interpolate(frame, [0, s5.durationFrames], [1.0, 1.04]);
  const pct = Math.round(
    interpolate(frame, [0, cues.repairs, cues.hair + 18], [52, 90, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const deepPop = spring({ frame: Math.max(0, frame - cues.deepRest), fps, config: { damping: 16, stiffness: 200 } });
  const repairPop = spring({ frame: Math.max(0, frame - cues.repairs), fps, config: { damping: 14, stiffness: 220 } });
  const hairPop = spring({ frame: Math.max(0, frame - cues.hair), fps, config: { damping: 14, stiffness: 220 } });

  return (
    <RisoPaperCanvas inverted>
      <AbsoluteFill style={{ transform: `scale(${camScale})`, opacity: 0.92 }}>
        <Img
          src={staticFile("riso-art/sleep_moon.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          padding: "48px 120px 260px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          alignItems: "center",
          gap: 22,
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", width: "100%", maxWidth: 1080 }}>
          <span style={{ fontFamily: FONT_SPACE_MONO, fontWeight: 700, fontSize: 18, color: RISO_COLORS.lime }}>
            PILLAR 03 // NIGHT REPAIR PRINT
          </span>
          <span style={{ fontFamily: FONT_SPACE_MONO, fontWeight: 700, fontSize: 18, color: RISO_COLORS.coral }}>
            7–8H DEEP REST
          </span>
        </div>

        <RisoHeadline text="PROTECT YOUR SLEEP." startFrame={2} fontSize={110} color={RISO_COLORS.cream} inverted />

        <div
          style={{
            width: "100%",
            maxWidth: 1080,
            backgroundColor: "rgba(17, 17, 17, 0.88)",
            border: `3px solid ${RISO_COLORS.cream}`,
            boxShadow: `8px 8px 0px ${RISO_COLORS.coral}`,
            padding: "22px 30px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontFamily: FONT_SPACE_MONO, fontWeight: 700, fontSize: 20, color: RISO_COLORS.cream }}>
              RECOVERY_INDEX
            </span>
            <span style={{ fontFamily: FONT_ANTON, fontSize: 44, color: RISO_COLORS.lime }}>{pct}%</span>
          </div>

          <div style={{ width: "100%", height: 16, border: `2px solid ${RISO_COLORS.cream}`, backgroundColor: RISO_COLORS.ink }}>
            <div style={{ width: `${pct}%`, height: "100%", backgroundColor: RISO_COLORS.lime }} />
          </div>

          {/* Voice-Reactive 30-Bar Equalizer */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, height: 54, opacity: deepPop }}>
            {Array.from({ length: 30 }).map((_, i) => {
              const barWave = 0.5 + 0.5 * Math.abs(Math.sin(frame * 0.22 + i * 0.45));
              const h = 10 + barWave * (16 + energy * 34);
              return (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: Math.min(54, h),
                    backgroundColor: i % 3 === 0 ? RISO_COLORS.coral : RISO_COLORS.lime,
                    border: `1.5px solid ${RISO_COLORS.cream}`,
                  }}
                />
              );
            })}
          </div>
        </div>

        <div style={{ display: "flex", gap: 22 }}>
          <div
            style={{
              backgroundColor: RISO_COLORS.lime,
              color: RISO_COLORS.ink,
              border: `3px solid ${RISO_COLORS.cream}`,
              padding: "10px 26px",
              fontFamily: FONT_BRICOLAGE,
              fontWeight: 800,
              fontSize: 22,
              opacity: repairPop,
              transform: `rotate(-1.2deg) scale(${0.85 + 0.15 * repairPop})`,
            }}
          >
            ✓ SKIN COLLAGEN REPAIR
          </div>
          <div
            style={{
              backgroundColor: RISO_COLORS.coral,
              color: "#FFFFFF",
              border: `3px solid ${RISO_COLORS.cream}`,
              padding: "10px 26px",
              fontFamily: FONT_BRICOLAGE,
              fontWeight: 800,
              fontSize: 22,
              opacity: hairPop,
              transform: `rotate(1.2deg) scale(${0.85 + 0.15 * hairPop})`,
            }}
          >
            ✓ HAIR FOLLICLE GROWTH
          </div>
        </div>
      </AbsoluteFill>
      <RisoRibbonWipe durationFrames={s5.durationFrames} color={RISO_COLORS.lime} />
    </RisoPaperCanvas>
  );
};
