import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { azureRevenueData } from "../data/chartData";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import SlideDescription from "./SlideDescription";

const W = 900;
const H = 500;
const PAD = { top: 70, right: 40, bottom: 70, left: 80 };

export default function AzureRevenueChart({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  const maxVal = Math.max(...azureRevenueData.map((d) => d.value));
  const chartH = H - PAD.top - PAD.bottom;
  const chartW = W - PAD.left - PAD.right;
  const barW = chartW / azureRevenueData.length;
  const gap = barW * 0.25;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <motion.h2
        className="text-white text-3xl font-bold mb-2 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <span className="text-blue-400">Microsoft</span> Intelligent Cloud —
        Tržby
      </motion.h2>
      <motion.p
        className="text-white/70 text-sm mb-6"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Čtvrtletní tržby v miliardách USD — růst tažený AI
      </motion.p>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-[85vw] max-w-[900px]">
        {/* Grid */}
        {[20, 25, 30, 35, 40].map((v) => {
          const y = PAD.top + chartH - (v / (maxVal * 1.15)) * chartH;
          return (
            <g key={v}>
              <line
                x1={PAD.left}
                y1={y}
                x2={W - PAD.right}
                y2={y}
                stroke="rgba(255,255,255,0.06)"
                strokeDasharray="4 4"
              />
              <text
                x={PAD.left - 10}
                y={y + 4}
                textAnchor="end"
                fill="rgba(255,255,255,0.5)"
                fontSize={11}
              >
                ${v}B
              </text>
            </g>
          );
        })}

        {/* Bars */}
        {azureRevenueData.map((d, i) => {
          const barH = (d.value / (maxVal * 1.15)) * chartH;
          const x = PAD.left + i * barW + gap / 2;
          const y = PAD.top + chartH - barH;

          return (
            <g key={d.label}>
              <motion.rect
                x={x}
                y={PAD.top + chartH}
                width={barW - gap}
                rx={4}
                fill={d.color || "#3b82f6"}
                initial={{ height: 0, y: PAD.top + chartH }}
                animate={animate ? { height: barH, y } : {}}
                transition={{
                  duration: 0.8,
                  delay: 0.3 + i * 0.12,
                  ease: "easeOut",
                }}
              />

              {/* Value label */}
              <motion.text
                x={x + (barW - gap) / 2}
                y={y - 8}
                textAnchor="middle"
                fill="white"
                fontSize={12}
                fontWeight="bold"
                initial={{ opacity: 0 }}
                animate={animate ? { opacity: 1 } : {}}
                transition={{ delay: 0.8 + i * 0.12, duration: 0.3 }}
              >
                ${d.value}B
              </motion.text>

              {/* Label */}
              <text
                x={x + (barW - gap) / 2}
                y={H - PAD.bottom + 25}
                textAnchor="middle"
                fill="rgba(255,255,255,0.6)"
                fontSize={10}
              >
                {d.label}
              </text>
            </g>
          );
        })}

        {/* Growth arrow */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={animate ? { opacity: 1 } : {}}
          transition={{ delay: 2, duration: 0.5 }}
        >
          <text
            x={W - PAD.right - 10}
            y={PAD.top + 10}
            textAnchor="end"
            fill="#22c55e"
            fontSize={20}
            fontWeight="bold"
          >
            +81 %
          </text>
          <text
            x={W - PAD.right - 10}
            y={PAD.top + 28}
            textAnchor="end"
            fill="rgba(255,255,255,0.6)"
            fontSize={11}
          >
            Růst tržeb z AI
          </text>
        </motion.g>
      </svg>

      <SlideDescription
        animate={animate}
        text="Microsoft masivně investuje do AI přes Azure a OpenAI partnerství. Tržby rostou, ale klíčová otázka zůstává: platí zákazníci za skutečnou hodnotu, nebo jen experimentují? Udržitelnost tohoto růstu teprve ukáže čas."
      />
    </div>
  );
}
