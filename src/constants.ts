import type { CelebrationStyle } from "./types";

export const defaultWish = {
  recipient: "",
  message: "",
  style: "midnight" as CelebrationStyle,
};

export const styleOptions: Array<{
  value: CelebrationStyle;
  title: string;
  description: string;
  swatch: string;
}> = [
  {
    value: "midnight",
    title: "Midnight",
    description: "Classic sky & stars",
    swatch: "from-slate-950 via-sky-800 to-sky-300",
  },
  {
    value: "aurora",
    title: "Aurora",
    description: "Dreamy northern lights",
    swatch: "from-sky-950 via-cyan-500 to-indigo-400",
  },
  {
    value: "royal",
    title: "Grand",
    description: "Bold and brilliant",
    swatch: "from-indigo-950 via-violet-700 to-sky-400",
  },
];
