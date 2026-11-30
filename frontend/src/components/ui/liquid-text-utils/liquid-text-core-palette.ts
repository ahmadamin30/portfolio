export type BjorkTone = "dark" | "light";

export interface BjorkTonePalette {
  background: string;
  text: string;
  muted: string;
  accent: string;
}

export const BJORK_PALETTE: Record<BjorkTone, BjorkTonePalette> = {
  dark: {
    background: "#090d14",
    text: "#dce6f2",
    muted: "#94a3b8",
    accent: "#38bdf8",
  },
  light: {
    background: "#fafafa",
    text: "#18181b",
    muted: "#52525b",
    accent: "#0284c7",
  },
};
