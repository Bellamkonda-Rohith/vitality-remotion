import fs from "node:fs";
import path from "node:path";

const storyboard = JSON.parse(fs.readFileSync(path.resolve("storyboard.json"), "utf8"));
const timing = JSON.parse(fs.readFileSync(path.resolve("src/data/timing.json"), "utf8"));
const fps = timing.fps || 30;

const phrases = [];
const beatScenes = [];

for (let sIdx = 0; sIdx < timing.scenes.length; sIdx++) {
  const scene = timing.scenes[sIdx];
  const sbScene = storyboard.scenes[sIdx] || {};
  const words = scene.vo.split(/\s+/).filter(Boolean);
  const chunkSize = 6;
  const numChunks = Math.ceil(words.length / chunkSize);

  const voStartSec = (scene.startFrame + scene.voOffsetFrames) / fps;
  const totalWeight = words.reduce((acc, w) => acc + Math.max(w.length, 2), 0) || 1;

  let tCursor = voStartSec;
  const timedWords = words.map((w) => {
    const wDur = (Math.max(w.length, 2) / totalWeight) * scene.voDurationSec;
    const startSec = Number(tCursor.toFixed(3));
    const endSec = Number((tCursor + wDur).toFixed(3));
    const localStartFrame = Math.max(0, Math.round((startSec - scene.startFrame / fps) * fps));
    const localEndFrame = Math.max(localStartFrame + 1, Math.round((endSec - scene.startFrame / fps) * fps));
    tCursor += wDur;
    return {
      word: w,
      startSec,
      endSec,
      localStartFrame,
      localEndFrame,
    };
  });

  for (let c = 0; c < numChunks; c++) {
    const slice = timedWords.slice(c * chunkSize, (c + 1) * chunkSize);
    phrases.push({
      startSec: slice[0].startSec,
      endSec: slice[slice.length - 1].endSec,
      words: slice.map(({ word, startSec, endSec }) => ({ word, startSec, endSec })),
    });
  }

  const cues = {};
  for (const cue of sbScene.cues || []) {
    const needle = cue.match.toLowerCase();
    const found = timedWords.find((tw) =>
      tw.word.toLowerCase().replace(/[^a-z0-9-]/g, "").includes(needle)
    );
    cues[cue.id] = found ? found.localStartFrame : 0;
  }

  beatScenes.push({
    ...scene,
    cues,
    words: timedWords,
  });
}

const captionsPath = path.resolve("src/data/captions.json");
fs.mkdirSync(path.dirname(captionsPath), { recursive: true });
fs.writeFileSync(captionsPath, JSON.stringify(phrases, null, 2));

const beatPath = path.resolve("src/data/beatTimings.json");
fs.writeFileSync(
  beatPath,
  JSON.stringify(
    {
      fps,
      totalFrames: timing.totalFrames,
      scenes: beatScenes,
    },
    null,
    2
  )
);

console.log(`Wrote ${phrases.length} audio-locked caption phrases -> ${captionsPath}`);
console.log(`Wrote frame-exact beatTimings.json -> ${beatPath}`);
