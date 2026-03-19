import { ComponentType } from "react";

export interface BRollSlideProps {
  isActive: boolean;
  direction: 1 | -1;
}

export type BRollSlide = ComponentType<BRollSlideProps>;

export interface SlideConfig {
  component: BRollSlide;
  label: string;
}

export interface ChartPoint {
  x: number;
  y: number;
  label?: string;
}

export interface BarDataItem {
  label: string;
  value: number;
  color?: string;
}

export interface ChatMessage {
  role: "user" | "bot";
  text: string;
  delay?: number;
}

export interface TweetData {
  author: string;
  handle: string;
  text: string;
  likes: string;
  sentiment: "positive" | "negative" | "neutral";
}
