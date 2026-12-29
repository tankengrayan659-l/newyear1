export type CelebrationStyle = "midnight" | "aurora" | "royal";

export type Wish = {
  id?: string;
  recipient: string;
  message: string;
  style: CelebrationStyle;
  imageUrl?: string;
};

export type TapBurst = {
  id: number;
  x: number;
  y: number;
};
