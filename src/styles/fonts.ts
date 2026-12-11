import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadSerif } from "@remotion/google-fonts/InstrumentSerif";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadOrbitron } from "@remotion/google-fonts/Orbitron";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadBricolage } from "@remotion/google-fonts/BricolageGrotesque";
import { loadFont as loadSpaceMono } from "@remotion/google-fonts/SpaceMono";

const jakarta = loadJakarta("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

const serif = loadSerif("italic", {
  weights: ["400"],
  subsets: ["latin"],
});

const mono = loadMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

const orbitron = loadOrbitron("normal", {
  weights: ["800", "900"],
  subsets: ["latin"],
});

const anton = loadAnton("normal", {
  weights: ["400"],
  subsets: ["latin"],
});

const bricolage = loadBricolage("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});

const spaceMono = loadSpaceMono("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});

export const FONT_SANS = jakarta.fontFamily;
export const FONT_SERIF = serif.fontFamily;
export const FONT_MONO = mono.fontFamily;
export const FONT_ORBITRON = orbitron.fontFamily;
export const FONT_ANTON = anton.fontFamily;
export const FONT_BRICOLAGE = bricolage.fontFamily;
export const FONT_SPACE_MONO = spaceMono.fontFamily;
export const fontSans = FONT_SANS;
export const fontSerif = FONT_SERIF;
