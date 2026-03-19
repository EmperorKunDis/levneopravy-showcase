import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import SlideDescription from "./SlideDescription";

export default function VaultVsPostcard({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  const freeFeatures = [
    "Sdílíte data s OpenAI",
    "Rate limity a výpadky",
    "Žádná integrace s CRM",
    "Historii může kdokoli vidět",
  ];

  const apiFeatures = [
    "Data zůstávají u vás",
    "Stabilní, škálovatelné",
    "Napojení na cokoliv",
    "Auditní log + šifrování",
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12">
      <motion.h2
        className="text-white text-3xl font-bold mb-2 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        Pohlednice vs. trezor
      </motion.h2>
      <motion.p
        className="text-white/70 text-sm mb-16"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Free ChatGPT vs. API — co se stane s vašimi daty?
      </motion.p>

      <div className="flex gap-16 items-start max-w-[900px]">
        {/* Left: Postcard (free ChatGPT) */}
        <motion.div
          className="flex-1 flex flex-col items-center"
          initial={{ opacity: 0, x: -50 }}
          animate={animate ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <div className="w-48 h-48 rounded-full bg-yellow-500/10 border-2 border-yellow-500/30 flex items-center justify-center mb-6">
            <svg viewBox="0 0 100 100" className="w-24 h-24">
              {/* Postcard */}
              <motion.rect
                x={15}
                y={25}
                width={70}
                height={50}
                rx={3}
                fill="none"
                stroke="#fbbf24"
                strokeWidth={2}
                initial={{ pathLength: 0 }}
                animate={animate ? { pathLength: 1 } : {}}
                transition={{ delay: 0.8, duration: 0.8 }}
              />
              {/* Lines on postcard */}
              {[0, 1, 2].map((i) => (
                <motion.line
                  key={i}
                  x1={55}
                  y1={38 + i * 10}
                  x2={78}
                  y2={38 + i * 10}
                  stroke="#fbbf2480"
                  strokeWidth={1}
                  initial={{ pathLength: 0 }}
                  animate={animate ? { pathLength: 1 } : {}}
                  transition={{ delay: 1.2 + i * 0.1 }}
                />
              ))}
              {/* Stamp */}
              <motion.rect
                x={60}
                y={28}
                width={18}
                height={14}
                rx={1}
                fill="#fbbf2420"
                stroke="#fbbf2460"
                strokeWidth={1}
                initial={{ opacity: 0 }}
                animate={animate ? { opacity: 1 } : {}}
                transition={{ delay: 1 }}
              />
              {/* Eye (someone watching) */}
              <motion.g
                initial={{ opacity: 0 }}
                animate={animate ? { opacity: 1 } : {}}
                transition={{ delay: 1.8 }}
              >
                <ellipse
                  cx={50}
                  cy={88}
                  rx={10}
                  ry={5}
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth={1.5}
                />
                <circle cx={50} cy={88} r={2.5} fill="#ef4444" />
              </motion.g>
            </svg>
          </div>

          <motion.div
            className="text-yellow-400 font-bold text-lg mb-2"
            initial={{ opacity: 0 }}
            animate={animate ? { opacity: 1 } : {}}
            transition={{ delay: 1.2 }}
          >
            Free ChatGPT
          </motion.div>
          <div className="space-y-2 text-center">
            {freeFeatures.map((text, i) => (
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

        {/* Right: Vault (API) */}
        <motion.div
          className="flex-1 flex flex-col items-center"
          initial={{ opacity: 0, x: 50 }}
          animate={animate ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <div className="w-48 h-48 rounded-full bg-emerald-500/10 border-2 border-emerald-500/30 flex items-center justify-center mb-6">
            <svg viewBox="0 0 100 100" className="w-24 h-24">
              {/* Vault door */}
              <motion.rect
                x={20}
                y={20}
                width={60}
                height={60}
                rx={6}
                fill="none"
                stroke="#22c55e"
                strokeWidth={2.5}
                initial={{ pathLength: 0 }}
                animate={animate ? { pathLength: 1 } : {}}
                transition={{ delay: 0.8, duration: 0.8 }}
              />
              {/* Handle */}
              <motion.circle
                cx={50}
                cy={50}
                r={12}
                fill="none"
                stroke="#22c55e"
                strokeWidth={2}
                initial={{ opacity: 0, rotate: 0 }}
                animate={animate ? { opacity: 1, rotate: 90 } : {}}
                transition={{ delay: 1.2, duration: 0.8 }}
              />
              <motion.line
                x1={50}
                y1={42}
                x2={50}
                y2={58}
                stroke="#22c55e"
                strokeWidth={2}
                initial={{ opacity: 0 }}
                animate={animate ? { opacity: 1 } : {}}
                transition={{ delay: 1.5 }}
              />
              <motion.line
                x1={42}
                y1={50}
                x2={58}
                y2={50}
                stroke="#22c55e"
                strokeWidth={2}
                initial={{ opacity: 0 }}
                animate={animate ? { opacity: 1 } : {}}
                transition={{ delay: 1.5 }}
              />
              {/* Lock indicators */}
              {[0, 1, 2].map((i) => (
                <motion.circle
                  key={i}
                  cx={68}
                  cy={30 + i * 12}
                  r={3}
                  fill="#22c55e"
                  initial={{ opacity: 0 }}
                  animate={animate ? { opacity: [0, 1] } : {}}
                  transition={{ delay: 1.8 + i * 0.2 }}
                />
              ))}
            </svg>
          </div>

          <motion.div
            className="text-emerald-400 font-bold text-lg mb-2"
            initial={{ opacity: 0 }}
            animate={animate ? { opacity: 1 } : {}}
            transition={{ delay: 1.2 }}
          >
            API + vlastní infra
          </motion.div>
          <div className="space-y-2 text-center">
            {apiFeatures.map((text, i) => (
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
        text="Free ChatGPT je jako psát firemní tajemství na pohlednici — každý si to může přečíst. API s vlastní infrastrukturou je trezor: data zůstanou u vás, máte kontrolu a audit trail."
      />
    </div>
  );
}
