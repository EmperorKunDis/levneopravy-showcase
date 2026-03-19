import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import SlideDescription from "./SlideDescription";

export default function ChainsawAnimation({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12">
      <motion.h2
        className="text-white text-3xl font-bold mb-2 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        Metafora motorové pily
      </motion.h2>
      <motion.p
        className="text-white/70 text-sm mb-16"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Nástroj je jen tak dobrý jako člověk, který ho používá
      </motion.p>

      <div className="flex gap-16 items-start max-w-[900px]">
        {/* Wrong usage */}
        <motion.div
          className="flex-1 flex flex-col items-center"
          initial={{ opacity: 0, x: -50 }}
          animate={animate ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <div className="w-48 h-48 rounded-full bg-red-500/10 border-2 border-red-500/30 flex items-center justify-center mb-6 relative overflow-hidden">
            {/* Chainsaw SVG */}
            <svg viewBox="0 0 100 100" className="w-24 h-24">
              <motion.rect
                x="20"
                y="35"
                width="60"
                height="15"
                rx="3"
                fill="#ef4444"
                initial={{ opacity: 0 }}
                animate={animate ? { opacity: 1 } : {}}
                transition={{ delay: 0.8, duration: 0.4 }}
              />
              <motion.rect
                x="10"
                y="40"
                width="15"
                height="8"
                rx="2"
                fill="#a3a3a3"
                initial={{ opacity: 0 }}
                animate={animate ? { opacity: 1 } : {}}
                transition={{ delay: 1, duration: 0.4 }}
              />
              {/* Sparks */}
              {[0, 1, 2, 3].map((s) => (
                <motion.circle
                  key={s}
                  cx={75 + s * 3}
                  cy={35 - s * 5}
                  r={2}
                  fill="#fbbf24"
                  initial={{ opacity: 0 }}
                  animate={animate ? { opacity: [0, 1, 0], y: [-5, -15] } : {}}
                  transition={{
                    delay: 1.5 + s * 0.1,
                    duration: 0.6,
                    repeat: Infinity,
                    repeatDelay: 1,
                  }}
                />
              ))}
            </svg>
            {/* X overlay */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0, scale: 0 }}
              animate={animate ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 1.5, type: "spring" }}
            >
              <div className="text-red-500 text-7xl font-bold opacity-30">
                X
              </div>
            </motion.div>
          </div>

          <motion.div
            className="text-red-400 font-bold text-lg mb-2"
            initial={{ opacity: 0 }}
            animate={animate ? { opacity: 1 } : {}}
            transition={{ delay: 1.2, duration: 0.4 }}
          >
            Špatně
          </motion.div>
          <div className="space-y-2 text-center">
            {[
              "Dát AI celou svou práci",
              "Žádná kontrola výstupů",
              "Nahradit myšlení promptováním",
              "Slepá důvěra ve výsledky AI",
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

        {/* Right usage */}
        <motion.div
          className="flex-1 flex flex-col items-center"
          initial={{ opacity: 0, x: 50 }}
          animate={animate ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <div className="w-48 h-48 rounded-full bg-emerald-500/10 border-2 border-emerald-500/30 flex items-center justify-center mb-6 relative">
            {/* Chainsaw SVG (proper use) */}
            <svg viewBox="0 0 100 100" className="w-24 h-24">
              <motion.rect
                x="20"
                y="35"
                width="60"
                height="15"
                rx="3"
                fill="#22c55e"
                initial={{ opacity: 0 }}
                animate={animate ? { opacity: 1 } : {}}
                transition={{ delay: 0.8, duration: 0.4 }}
              />
              <motion.rect
                x="10"
                y="40"
                width="15"
                height="8"
                rx="2"
                fill="#a3a3a3"
                initial={{ opacity: 0 }}
                animate={animate ? { opacity: 1 } : {}}
                transition={{ delay: 1, duration: 0.4 }}
              />
              {/* Checkmark */}
              <motion.path
                d="M 35 65 L 45 75 L 65 55"
                fill="none"
                stroke="#22c55e"
                strokeWidth={4}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={animate ? { pathLength: 1 } : {}}
                transition={{ delay: 1.5, duration: 0.6 }}
              />
            </svg>
          </div>

          <motion.div
            className="text-emerald-400 font-bold text-lg mb-2"
            initial={{ opacity: 0 }}
            animate={animate ? { opacity: 1 } : {}}
            transition={{ delay: 1.2, duration: 0.4 }}
          >
            Správně
          </motion.div>
          <div className="space-y-2 text-center">
            {[
              "AI jako násobitel síly",
              "Vždy ověřit a zkontrolovat",
              "Pochopit, než zautomatizuješ",
              "Lidský úsudek + rychlost AI",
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
        text="Motorová pila je fantastický nástroj — v rukou zkušeného dřevorubce. V rukou nováčka je nebezpečná. Stejně tak AI: zrychlí práci odborníka, ale nenahradí chybějící znalosti a úsudek. Nástroj ≠ dovednost."
      />
    </div>
  );
}
