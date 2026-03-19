import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";

const headlines = [
  "\u201EAI nahrad\u00ED v\u0161echny program\u00E1tory do 2025\u201C",
  "\u201EChatGPT je jen hype, za rok ho nikdo nebude pou\u017E\u00EDvat\u201C",
  "\u201ESta\u010D\u00ED zadat prompt a m\u00E1te hotovo\u201C",
  "\u201EAI je jen vylep\u0161en\u00FD autocomplete\u201C",
  "\u201EKdo nem\u00E1 AI, ten prohr\u00E1l\u201C",
  "\u201EAI nepot\u0159ebuje \u017E\u00E1dn\u00FD lidsk\u00FD dohled\u201C",
];

export default function IntroMontage({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 200);
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [showTitle, setShowTitle] = useState(false);

  useEffect(() => {
    if (!animate) {
      setHeadlineIndex(0);
      setShowTitle(false);
      return;
    }

    const timers: ReturnType<typeof setTimeout>[] = [];

    // Cycle through headlines quickly
    headlines.forEach((_, i) => {
      timers.push(setTimeout(() => setHeadlineIndex(i), 400 + i * 500));
    });

    // Show title after headlines
    timers.push(
      setTimeout(() => setShowTitle(true), 400 + headlines.length * 500),
    );

    return () => timers.forEach(clearTimeout);
  }, [animate]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12 relative overflow-hidden">
      {/* Background flash effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: [0, 0.05, 0] } : {}}
        transition={{ duration: 0.3, repeat: 6, repeatDelay: 0.5 }}
        style={{
          background: "radial-gradient(circle, white 0%, transparent 70%)",
        }}
      />

      {/* Headlines cycling */}
      {!showTitle && (
        <AnimatePresence mode="wait">
          <motion.div
            key={headlineIndex}
            className="text-white/60 text-xl md:text-2xl text-center max-w-[700px] italic"
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.05, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            {headlines[headlineIndex]}
          </motion.div>
        </AnimatePresence>
      )}

      {/* Main title */}
      {showTitle && (
        <div className="flex flex-col items-center">
          <motion.div
            className="text-red-500 text-lg font-mono tracking-[0.3em] uppercase mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Praut představuje
          </motion.div>

          <motion.h1
            className="text-white text-6xl md:text-7xl font-black text-center leading-tight"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6, type: "spring" }}
          >
            10 MÝTŮ
            <br />
            <span className="text-red-500">O AI</span>
          </motion.h1>

          <motion.div
            className="w-32 h-1 bg-red-500/60 rounded-full mt-8"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          />

          <motion.p
            className="text-white/50 text-sm mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            Které z nich věříte vy?
          </motion.p>
        </div>
      )}
    </div>
  );
}
