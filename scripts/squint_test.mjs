import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const compId = process.argv[2] || "VitalityReels";
const outDir = path.resolve("out/squint");
fs.mkdirSync(outDir, { recursive: true });

const beatTimings = JSON.parse(fs.readFileSync(path.resolve("src/data/beatTimings.json"), "utf8"));
const maxFrame = Math.max(12, (beatTimings.totalFrames || 1500) - 5);
const step = Math.floor(maxFrame / 11);
const frames = Array.from({ length: 12 }, (_, i) => Math.min(maxFrame, i * step));

for (let i = 0; i < frames.length; i++) {
  const f = frames[i];
  const img = path.join(outDir, `frame_${String(i + 1).padStart(2, "0")}.png`);
  execSync(`npx remotion still src/index.ts ${compId} "${img}" --frame=${f}`, { stdio: "inherit" });
}

const board = path.resolve("out/squint_test_board.png");
execSync(
  `ffmpeg -y -pattern_type glob -i "${outDir}/frame_*.png" -filter_complex "scale=360:-1,tile=4x3:padding=8:margin=8:color=0x0F172A" "${board}"`,
  { stdio: "inherit" }
);
console.log(`Squint-Test 4x3 contact sheet -> ${board}`);
