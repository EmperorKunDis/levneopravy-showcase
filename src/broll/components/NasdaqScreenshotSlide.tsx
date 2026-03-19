import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import ScreenshotSlide from "./ScreenshotSlide";

export default function NasdaqScreenshotSlide({
  isActive,
  direction,
}: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  return (
    <ScreenshotSlide
      isActive={isActive}
      direction={direction}
      title="Dot-com krach 2000 vs. AI 2024"
      overlayText="-78 %"
      overlayColor="#ef4444"
      description="NASDAQ spadl o 78 % během dot-com krachu. Přesto z té éry vzešly Amazon, Google a eBay. Bubliny praskají — ale technologie, které za nimi stojí, zůstávají a mění svět."
    >
      <div className="w-full max-w-[600px]">
        {/* Stylized chart */}
        <svg viewBox="0 0 600 250" className="w-full">
          {/* Grid lines */}
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.line
              key={i}
              x1={50}
              y1={30 + i * 50}
              x2={570}
              y2={30 + i * 50}
              stroke="rgba(255,255,255,0.05)"
              strokeWidth={1}
              initial={{ opacity: 0 }}
              animate={animate ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 + i * 0.05 }}
            />
          ))}

          {/* Y-axis labels */}
          {["5000", "4000", "3000", "2000", "1000"].map((label, i) => (
            <motion.text
              key={label}
              x={40}
              y={35 + i * 50}
              textAnchor="end"
              fill="rgba(255,255,255,0.3)"
              fontSize={10}
              initial={{ opacity: 0 }}
              animate={animate ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
            >
              {label}
            </motion.text>
          ))}

          {/* NASDAQ line - rise and crash */}
          <motion.path
            d="M 60 200 C 100 195 150 180 200 160 C 250 130 300 60 350 40 C 370 35 380 38 400 80 C 430 140 460 190 520 210 C 540 215 555 213 570 210"
            fill="none"
            stroke="#ef4444"
            strokeWidth={2.5}
            initial={{ pathLength: 0 }}
            animate={animate ? { pathLength: 1 } : {}}
            transition={{ delay: 0.8, duration: 2.5, ease: "easeInOut" }}
          />

          {/* Peak marker */}
          <motion.g
            initial={{ opacity: 0 }}
            animate={animate ? { opacity: 1 } : {}}
            transition={{ delay: 2.0 }}
          >
            <circle cx={350} cy={40} r={4} fill="#ef4444" />
            <text
              x={350}
              y={25}
              textAnchor="middle"
              fill="#ef4444"
              fontSize={11}
              fontWeight="bold"
            >
              Březen 2000
            </text>
          </motion.g>

          {/* Bottom marker */}
          <motion.g
            initial={{ opacity: 0 }}
            animate={animate ? { opacity: 1 } : {}}
            transition={{ delay: 2.8 }}
          >
            <circle cx={520} cy={210} r={4} fill="#f97316" />
            <text
              x={520}
              y={230}
              textAnchor="middle"
              fill="#f97316"
              fontSize={11}
              fontWeight="bold"
            >
              Říjen 2002
            </text>
          </motion.g>

          {/* X-axis labels */}
          {["1998", "1999", "2000", "2001", "2002"].map((label, i) => (
            <motion.text
              key={label}
              x={80 + i * 120}
              y={245}
              textAnchor="middle"
              fill="rgba(255,255,255,0.3)"
              fontSize={10}
              initial={{ opacity: 0 }}
              animate={animate ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
            >
              {label}
            </motion.text>
          ))}
        </svg>

        {/* Stat badges */}
        <div className="flex justify-center gap-6 mt-4">
          <motion.div
            className="bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-2 text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={animate ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 2.5 }}
          >
            <div className="text-red-400 font-bold text-lg">$5 bilionů</div>
            <div className="text-white/40 text-xs">Ztracená tržní hodnota</div>
          </motion.div>
          <motion.div
            className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-4 py-2 text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={animate ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 2.8 }}
          >
            <div className="text-emerald-400 font-bold text-lg">
              Amazon, Google
            </div>
            <div className="text-white/40 text-xs">Přežili a dominují</div>
          </motion.div>
        </div>
      </div>
    </ScreenshotSlide>
  );
}
