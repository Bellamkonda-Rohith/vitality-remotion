import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { RisoScene01 } from "./riso-scenes/RisoScene01";
import { RisoScene02 } from "./riso-scenes/RisoScene02";
import { RisoScene03 } from "./riso-scenes/RisoScene03";
import { RisoScene04 } from "./riso-scenes/RisoScene04";
import { RisoScene05 } from "./riso-scenes/RisoScene05";
import { RisoScene06 } from "./riso-scenes/RisoScene06";
import { RisoCaptionOverlay } from "./components/RisoCaptionOverlay";
import beatTimings from "./data/beatTimings.json";

const RISO_SCENES = [RisoScene01, RisoScene02, RisoScene03, RisoScene04, RisoScene05, RisoScene06];

export const RisographVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const total = beatTimings.totalFrames;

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

  const sfxCues: Array<{ frame: number; file: string; vol: number }> = [
    { frame: 2, file: "sfx/deep_sub_swell.wav", vol: 0.13 },
    { frame: s1.cues.creams, file: "sfx/crisp_ui_pop.wav", vol: 0.15 },
    { frame: s1.cues.skin, file: "sfx/paper_whoosh.wav", vol: 0.13 },
    { frame: s2.startFrame + s2.cues.sugar, file: "sfx/crisp_ui_pop.wav", vol: 0.14 },
    { frame: s2.startFrame + s2.cues.sitting, file: "sfx/crisp_ui_pop.wav", vol: 0.14 },
    { frame: s2.startFrame + s2.cues.skinBreak, file: "sfx/deep_sub_swell.wav", vol: 0.13 },
    { frame: s3.startFrame + s3.cues.protein, file: "sfx/soft_mouse_click.wav", vol: 0.14 },
    { frame: s3.startFrame + s3.cues.fiber, file: "sfx/soft_mouse_click.wav", vol: 0.14 },
    { frame: s3.startFrame + s3.cues.zinc, file: "sfx/soft_mouse_click.wav", vol: 0.14 },
    { frame: s3.startFrame + s3.cues.water, file: "sfx/water_drop.wav", vol: 0.15 },
    { frame: s4.startFrame + s4.cues.weights, file: "sfx/crisp_ui_pop.wav", vol: 0.14 },
    { frame: s4.startFrame + s4.cues.walk, file: "sfx/crisp_ui_pop.wav", vol: 0.14 },
    { frame: s4.startFrame + s4.cues.rinse, file: "sfx/water_drop.wav", vol: 0.14 },
    { frame: s5.startFrame + s5.cues.deepRest, file: "sfx/riser.wav", vol: 0.12 },
    { frame: s6.startFrame + Math.max(76, s6.cues.rebuild - 6), file: "sfx/crisp_ui_pop.wav", vol: 0.15 },
  ];

  return (
    <AbsoluteFill>
      {beatTimings.scenes.map((scene, idx) => {
        const Comp = RISO_SCENES[idx];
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
                  volume={idx === 4 ? 0.15 : 0.12}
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

      <RisoCaptionOverlay />

      <Audio src={staticFile("music/bed.mp3")} volume={musicVol} />
    </AbsoluteFill>
  );
};
