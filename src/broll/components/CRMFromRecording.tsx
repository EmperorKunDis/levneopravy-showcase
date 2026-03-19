import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import SlideDescription from "./SlideDescription";
import { crmFields } from "../data/crmData";

export default function CRMFromRecording({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12">
      <motion.h2
        className="text-white text-3xl font-bold mb-2 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        Ze schůzky rovnou do CRM
      </motion.h2>
      <motion.p
        className="text-white/70 text-sm mb-10"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Nahrávka → AI přepis → automaticky vyplněný CRM
      </motion.p>

      <div className="flex items-start gap-8 max-w-[900px] w-full">
        {/* Left: Microphone + waveform */}
        <motion.div
          className="flex flex-col items-center gap-4 flex-shrink-0"
          initial={{ opacity: 0, x: -30 }}
          animate={animate ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <div className="w-24 h-24 rounded-full bg-purple-500/10 border-2 border-purple-500/30 flex items-center justify-center">
            <span className="text-4xl">🎙️</span>
          </div>
          <div className="text-purple-400 text-xs font-medium">Nahrávka</div>

          {/* Waveform */}
          <div className="flex items-center gap-1 h-8">
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={i}
                className="w-1 bg-purple-400/60 rounded-full"
                initial={{ height: 4 }}
                animate={
                  animate ? { height: [4, 8 + Math.random() * 20, 4] } : {}
                }
                transition={{
                  delay: 0.8 + i * 0.05,
                  duration: 0.8,
                  repeat: Infinity,
                  repeatDelay: 0.2,
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* Arrow */}
        <motion.div
          className="text-white/30 text-2xl mt-10"
          initial={{ opacity: 0 }}
          animate={animate ? { opacity: 1 } : {}}
          transition={{ delay: 1.2 }}
        >
          →
        </motion.div>

        {/* Middle: AI */}
        <motion.div
          className="flex flex-col items-center gap-2 flex-shrink-0 mt-2"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={animate ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 1.0, type: "spring" }}
        >
          <div className="w-16 h-16 rounded-full bg-blue-500/10 border-2 border-blue-500/30 flex items-center justify-center">
            <span className="text-2xl">🧠</span>
          </div>
          <div className="text-blue-400 text-xs font-medium">AI</div>
        </motion.div>

        {/* Arrow */}
        <motion.div
          className="text-white/30 text-2xl mt-10"
          initial={{ opacity: 0 }}
          animate={animate ? { opacity: 1 } : {}}
          transition={{ delay: 1.8 }}
        >
          →
        </motion.div>

        {/* Right: CRM Form */}
        <motion.div
          className="flex-1 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-5"
          initial={{ opacity: 0, x: 30 }}
          animate={animate ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 1.5, duration: 0.5 }}
        >
          <div className="text-emerald-400 font-bold text-sm mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            CRM — Nový kontakt
          </div>
          <div className="space-y-3">
            {crmFields.map((field) => (
              <motion.div
                key={field.label}
                className="flex flex-col gap-1"
                initial={{ opacity: 0, x: 10 }}
                animate={animate ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 1.5 + field.delay, duration: 0.4 }}
              >
                <span className="text-white/40 text-xs">{field.label}</span>
                <motion.div
                  className="bg-black/30 rounded px-3 py-1.5 text-sm text-emerald-300/80 font-mono border border-emerald-500/10"
                  initial={{ width: 0 }}
                  animate={animate ? { width: "auto" } : {}}
                  transition={{ delay: 1.5 + field.delay + 0.2, duration: 0.3 }}
                >
                  {field.value}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <SlideDescription
        animate={animate}
        text="Po každé schůzce: AI přepíše nahrávku, vytáhne klíčové informace a automaticky vyplní CRM. Žádné ruční přepisování, žádné ztracené kontakty. Tohle je AI, která šetří reálný čas."
      />
    </div>
  );
}
