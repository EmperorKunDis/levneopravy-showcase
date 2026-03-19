import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import SlideDescription from "./SlideDescription";

export default function WellVsPlumbing({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12">
      <motion.h2
        className="text-white text-3xl font-bold mb-2 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        Studna vs. vodovod
      </motion.h2>
      <motion.p
        className="text-white/70 text-sm mb-16"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Jak firmy „automatizují" vs. skutečná automatizace
      </motion.p>

      <div className="flex gap-16 items-start max-w-[900px]">
        {/* Left: Buckets from well */}
        <motion.div
          className="flex-1 flex flex-col items-center"
          initial={{ opacity: 0, x: -50 }}
          animate={animate ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <div className="w-48 h-48 rounded-full bg-orange-500/10 border-2 border-orange-500/30 flex items-center justify-center mb-6">
            <svg viewBox="0 0 100 100" className="w-24 h-24">
              {/* Well */}
              <motion.rect
                x={30}
                y={50}
                width={40}
                height={30}
                rx={3}
                fill="none"
                stroke="#f97316"
                strokeWidth={2}
                initial={{ pathLength: 0 }}
                animate={animate ? { pathLength: 1 } : {}}
                transition={{ delay: 0.8, duration: 0.6 }}
              />
              {/* Well roof */}
              <motion.path
                d="M 25 50 L 50 35 L 75 50"
                fill="none"
                stroke="#f97316"
                strokeWidth={2}
                initial={{ pathLength: 0 }}
                animate={animate ? { pathLength: 1 } : {}}
                transition={{ delay: 1, duration: 0.5 }}
              />
              {/* Bucket */}
              <motion.path
                d="M 42 65 L 45 75 L 55 75 L 58 65"
                fill="none"
                stroke="#fbbf24"
                strokeWidth={1.5}
                initial={{ opacity: 0 }}
                animate={animate ? { opacity: 1 } : {}}
                transition={{ delay: 1.2 }}
              />
              {/* Water drops */}
              {[0, 1, 2].map((i) => (
                <motion.circle
                  key={i}
                  cx={48 + i * 4}
                  cy={78}
                  r={1.5}
                  fill="#60a5fa"
                  initial={{ opacity: 0 }}
                  animate={animate ? { opacity: [0, 1, 0], y: [0, 8] } : {}}
                  transition={{
                    delay: 1.5 + i * 0.2,
                    duration: 0.8,
                    repeat: Infinity,
                    repeatDelay: 1.5,
                  }}
                />
              ))}
            </svg>
          </div>

          <motion.div
            className="text-orange-400 font-bold text-lg mb-2"
            initial={{ opacity: 0 }}
            animate={animate ? { opacity: 1 } : {}}
            transition={{ delay: 1.2 }}
          >
            Ctrl+C / Ctrl+V
          </motion.div>
          <div className="space-y-2 text-center">
            {[
              "Ruční kopírování dat",
              "Excel → Email → CRM",
              "Opakuje se 50× denně",
              "Chybovost 15 %",
            ].map((text, i) => (
              <motion.div
                key={text}
                className="text-white/70 text-sm"
                initial={{ opacity: 0 }}
                animate={animate ? { opacity: 1 } : {}}
                transition={{ delay: 1.4 + i * 0.15 }}
              >
                {text}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Divider */}
        <motion.div
          className="w-px h-80 bg-white/10 self-center"
          initial={{ scaleY: 0 }}
          animate={animate ? { scaleY: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
        />

        {/* Right: Plumbing */}
        <motion.div
          className="flex-1 flex flex-col items-center"
          initial={{ opacity: 0, x: 50 }}
          animate={animate ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <div className="w-48 h-48 rounded-full bg-blue-500/10 border-2 border-blue-500/30 flex items-center justify-center mb-6">
            <svg viewBox="0 0 100 100" className="w-24 h-24">
              {/* Pipes */}
              <motion.path
                d="M 20 30 L 50 30 L 50 50 L 80 50 L 80 70"
                fill="none"
                stroke="#3b82f6"
                strokeWidth={3}
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={animate ? { pathLength: 1 } : {}}
                transition={{ delay: 0.8, duration: 1.2 }}
              />
              {/* Valve */}
              <motion.circle
                cx={50}
                cy={50}
                r={6}
                fill="none"
                stroke="#22c55e"
                strokeWidth={2}
                initial={{ opacity: 0, scale: 0 }}
                animate={animate ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1.5, type: "spring" }}
              />
              {/* Flow arrows */}
              {[0, 1, 2].map((i) => (
                <motion.circle
                  key={i}
                  cx={30 + i * 15}
                  cy={30}
                  r={2}
                  fill="#60a5fa"
                  initial={{ opacity: 0 }}
                  animate={animate ? { opacity: [0, 1, 0], x: [0, 10] } : {}}
                  transition={{
                    delay: 1.8 + i * 0.3,
                    duration: 1,
                    repeat: Infinity,
                    repeatDelay: 0.5,
                  }}
                />
              ))}
              {/* Faucet output */}
              <motion.path
                d="M 75 70 L 85 70 L 85 80 L 75 80"
                fill="none"
                stroke="#3b82f6"
                strokeWidth={2}
                initial={{ opacity: 0 }}
                animate={animate ? { opacity: 1 } : {}}
                transition={{ delay: 1.5 }}
              />
            </svg>
          </div>

          <motion.div
            className="text-blue-400 font-bold text-lg mb-2"
            initial={{ opacity: 0 }}
            animate={animate ? { opacity: 1 } : {}}
            transition={{ delay: 1.2 }}
          >
            Make.com / n8n
          </motion.div>
          <div className="space-y-2 text-center">
            {[
              "Automatický tok dat",
              "Trigger → Akce → Výstup",
              "Běží 24/7 bez zásahu",
              "Chybovost 0.1 %",
            ].map((text, i) => (
              <motion.div
                key={text}
                className="text-white/70 text-sm"
                initial={{ opacity: 0 }}
                animate={animate ? { opacity: 1 } : {}}
                transition={{ delay: 1.4 + i * 0.15 }}
              >
                {text}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <SlideDescription
        animate={animate}
        text="GPT wrapper bez automatizace je jako nosit kýble ze studny. Skutečná hodnota AI je v propojení — Make.com, n8n, Zapier napojí AI na vaše systémy a data tečou sama."
      />
    </div>
  );
}
