import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Scene01 } from "./scenes/Scene01";
import { Scene02 } from "./scenes/Scene02";
import { Scene03 } from "./scenes/Scene03";
import { Scene04 } from "./scenes/Scene04";
import { Scene05 } from "./scenes/Scene05";
import { Scene06 } from "./scenes/Scene06";
import { CaptionOverlay } from "./components/CaptionOverlay";
import beatTimings from "./data/beatTimings.json";

const SCENE_COMPONENTS = [Scene01, Scene02, Scene03, Scene04, Scene05, Scene06];

export const VitalityVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const total = beatTimings.totalFrames;

  // Dynamic music envelope: -22 dB (~0.08) under VO, swelling at scene transitions
  const transitionFrames = beatTimings.scenes.slice(1).map((s) => s.startFrame);
  let musicVol = 0.08;
  for (const tf of transitionFrames) {
    if (Math.abs(frame - tf) <= 12) {
      musicVol = 0.16;
      break;
    }
  }
  if (frame > total - 45) {
    musicVol = interpolate(frame, [total - 45, total], [0.1, 0], { extrapolateRight: "clamp" });
  }

  const s1 = beatTimings.scenes[0];
  const s2 = beatTimings.scenes[1];
  const s3 = beatTimings.scenes[2];
  const s4 = beatTimings.scenes[3];
  const s5 = beatTimings.scenes[4];
  const s6 = beatTimings.scenes[5];

  // Cue-locked Foley SFX triggers (exact peak-of-motion frames)
  const sfxCues: Array<{ frame: number; file: string; vol: number }> = [
    { frame: 12, file: "sfx/soft_mouse_click.wav", vol: 0.14 },
    { frame: s1.cues.creams, file: "sfx/crisp_ui_pop.wav", vol: 0.15 },
    { frame: s1.cues.system, file: "sfx/paper_whoosh.wav", vol: 0.12 },
    { frame: s1.cues.skin, file: "sfx/crisp_ui_pop.wav", vol: 0.12 },
    { frame: s2.startFrame + s2.cues.sugar, file: "sfx/crisp_ui_pop.wav", vol: 0.13 },
    { frame: s2.startFrame + s2.cues.sitting, file: "sfx/crisp_ui_pop.wav", vol: 0.13 },
    { frame: s3.startFrame + s3.cues.protein, file: "sfx/crisp_ui_pop.wav", vol: 0.14 },
    { frame: s3.startFrame + s3.cues.fiber, file: "sfx/crisp_ui_pop.wav", vol: 0.14 },
    { frame: s3.startFrame + s3.cues.zinc, file: "sfx/crisp_ui_pop.wav", vol: 0.14 },
    { frame: s3.startFrame + s3.cues.water, file: "sfx/water_drop.wav", vol: 0.15 },
    { frame: s4.startFrame + s4.cues.weights, file: "sfx/crisp_ui_pop.wav", vol: 0.13 },
    { frame: s4.startFrame + s4.cues.walk, file: "sfx/crisp_ui_pop.wav", vol: 0.13 },
    { frame: s4.startFrame + s4.cues.rinse, file: "sfx/water_drop.wav", vol: 0.14 },
    { frame: s5.startFrame + s5.cues.deepRest, file: "sfx/riser.wav", vol: 0.12 },
    { frame: s6.startFrame + Math.max(85, s6.cues.rebuild - 6), file: "sfx/crisp_ui_pop.wav", vol: 0.15 },
  ];

  return (
    <AbsoluteFill>
      {beatTimings.scenes.map((scene, idx) => {
        const Comp = SCENE_COMPONENTS[idx];
        return (
          <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames}>
            <Comp />
            <Sequence from={scene.voOffsetFrames}>
              <Audio src={staticFile(scene.audioFile)} volume={1.0} />
            </Sequence>
            {idx > 0 && (
              <Sequence from={0} durationInFrames={35}>
                <Audio
                  src={staticFile(idx === 4 ? "sfx/deep_sub_swell.wav" : "sfx/paper_whoosh.wav")}
                  volume={idx === 4 ? 0.16 : 0.12}
                />
              </Sequence>
            )}
          </Sequence>
        );
      })}

      {sfxCues.map((cue, idx) => (
        <Sequence key={`${cue.file}-${idx}`} from={Math.max(0, cue.frame)} durationInFrames={30}>
          <Audio src={staticFile(cue.file)} volume={cue.vol} />
        </Sequence>
      ))}

      <CaptionOverlay />

      {/* Dynamic Music Bed */}
      <Audio src={staticFile("music/bed.mp3")} volume={musicVol} />
    </AbsoluteFill>
  );
};
