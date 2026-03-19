import { motion } from "framer-motion";
import { ReactNode } from "react";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import SlideDescription from "./SlideDescription";

interface ScreenshotSlideProps extends BRollSlideProps {
  title: string;
  overlayText?: string;
  overlayColor?: string;
  highlightArea?: { top: string; left: string; width: string; height: string };
  description: string;
  children?: ReactNode;
}

export default function ScreenshotSlide({
  isActive,
  title,
  overlayText,
  overlayColor = "#fbbf24",
  highlightArea,
  description,
  children,
}: ScreenshotSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12">
      <motion.h2
        className="text-white text-3xl font-bold mb-8 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        {title}
      </motion.h2>

      <motion.div
        className="relative max-w-[900px] w-[85vw] rounded-2xl overflow-hidden bg-white/5 border border-white/10"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={animate ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.3, duration: 0.6 }}
        style={{
          boxShadow: "inset 0 0 80px rgba(0,0,0,0.6)",
        }}
      >
        {/* Content area */}
        <div className="relative p-8 min-h-[300px] flex items-center justify-center">
          {children}

          {/* Optional highlight area */}
          {highlightArea && (
            <motion.div
              className="absolute border-2 rounded-lg"
              style={{
                borderColor: overlayColor,
                top: highlightArea.top,
                left: highlightArea.left,
                width: highlightArea.width,
                height: highlightArea.height,
                boxShadow: `0 0 20px ${overlayColor}40`,
              }}
              initial={{ opacity: 0 }}
              animate={animate ? { opacity: 1 } : {}}
              transition={{ delay: 1.0, duration: 0.5 }}
            />
          )}
        </div>

        {/* Optional overlay text */}
        {overlayText && (
          <motion.div
            className="absolute top-6 right-6 px-4 py-2 rounded-lg font-bold text-2xl"
            style={{
              backgroundColor: `${overlayColor}20`,
              color: overlayColor,
              border: `1px solid ${overlayColor}40`,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={animate ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.8, type: "spring" }}
          >
            {overlayText}
          </motion.div>
        )}

        {/* Vignette overlay */}
        <div
          className="absolute inset-0 pointer-events-none rounded-2xl"
          style={{
            boxShadow: "inset 0 0 80px rgba(0,0,0,0.6)",
          }}
        />
      </motion.div>

      <SlideDescription animate={animate} text={description} />
    </div>
  );
}
