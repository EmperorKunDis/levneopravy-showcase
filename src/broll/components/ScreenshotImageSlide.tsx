import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import ScreenshotSlide from "./ScreenshotSlide";

export interface ScreenshotImageConfig {
  id: string;
  image: string;
  title: string;
  description: string;
  overlayText?: string;
  overlayColor?: string;
  highlightArea?: { top: string; left: string; width: string; height: string };
}

interface ScreenshotImageSlideProps extends BRollSlideProps {
  config: ScreenshotImageConfig;
}

export default function ScreenshotImageSlide({
  isActive,
  direction,
  config,
}: ScreenshotImageSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  return (
    <ScreenshotSlide
      isActive={isActive}
      direction={direction}
      title={config.title}
      overlayText={config.overlayText}
      overlayColor={config.overlayColor}
      highlightArea={config.highlightArea}
      description={config.description}
    >
      <motion.img
        src={config.image}
        alt={config.title}
        className="w-full h-auto rounded-lg"
        initial={{ opacity: 0, scale: 1 }}
        animate={animate ? { opacity: 1, scale: 1.05 } : {}}
        transition={{ duration: 1.2, ease: "easeOut" }}
        draggable={false}
      />
    </ScreenshotSlide>
  );
}
