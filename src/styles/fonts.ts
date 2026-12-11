import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadSerif } from "@remotion/google-fonts/InstrumentSerif";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadOrbitron } from "@remotion/google-fonts/Orbitron";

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

export const FONT_SANS = jakarta.fontFamily;
export const FONT_SERIF = serif.fontFamily;
export const FONT_MONO = mono.fontFamily;
export const FONT_ORBITRON = orbitron.fontFamily;
export const fontSans = FONT_SANS;
export const fontSerif = FONT_SERIF;
