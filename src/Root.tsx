import React from "react";
import { Composition } from "remotion";
import { VitalityVideo } from "./VitalityVideo";
import { PromptMotionVideo } from "./PromptMotionVideo";
import { RisographVideo } from "./RisographVideo";
import timing from "./data/beatTimings.json";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="VitalityReels"
        component={VitalityVideo}
        durationInFrames={timing.totalFrames}
        fps={timing.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id="VitalityYouTube"
        component={VitalityVideo}
        durationInFrames={timing.totalFrames}
        fps={timing.fps}
        width={1920}
        height={1080}
      />
      <Composition
        id="PromptMotionReels"
        component={PromptMotionVideo}
        durationInFrames={timing.totalFrames}
        fps={timing.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id="PromptMotionYouTube"
        component={PromptMotionVideo}
        durationInFrames={timing.totalFrames}
        fps={timing.fps}
        width={1920}
        height={1080}
      />
      <Composition
        id="RisographYouTube"
        component={RisographVideo}
        durationInFrames={timing.totalFrames}
        fps={timing.fps}
        width={1920}
        height={1080}
      />
    </>
  );
};
