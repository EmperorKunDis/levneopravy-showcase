import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import SlideDescription from "./SlideDescription";

export default function AutopilotAnimation({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  const phases = [
    {
      label: "AI řídí",
      sublabel: "90 % času",
      icon: "🤖",
      color: "#3b82f6",
      delay: 1.0,
    },
    {
      label: "Srnka!",
      sublabel: "Neočekávaná situace",
      icon: "🦌",
      color: "#f59e0b",
      delay: 2.0,
    },
    {
      label: "Člověk zasáhne",
      sublabel: "Kritických 10 %",
      icon: "🧑",
      color: "#22c55e",
      delay: 3.0,
    },
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12">
      <motion.h2
        className="text-white text-3xl font-bold mb-2 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        Autopilot ≠ bez řidiče
      </motion.h2>
      <motion.p
        className="text-white/70 text-sm mb-12"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Human-in-the-loop: AI dělá rutinu, člověk řeší výjimky
      </motion.p>

      {/* Road scene */}
      <motion.div
        className="relative w-full max-w-[700px] h-40 mb-10"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ delay: 0.5 }}
      >
        <svg viewBox="0 0 700 150" className="w-full h-full">
          {/* Road */}
          <rect x={0} y={80} width={700} height={50} fill="#1e293b" rx={4} />
          <motion.line
            x1={0}
            y1={105}
            x2={700}
            y2={105}
            stroke="#fbbf24"
            strokeWidth={2}
            strokeDasharray="20 15"
            initial={{ pathLength: 0 }}
            animate={animate ? { pathLength: 1 } : {}}
            transition={{ delay: 0.6, duration: 1.5 }}
          />

          {/* Car */}
          <motion.g
            initial={{ x: 50 }}
            animate={animate ? { x: [50, 350, 320, 500] } : {}}
            transition={{
              delay: 0.8,
              duration: 4,
              times: [0, 0.45, 0.55, 1],
              ease: "easeInOut",
            }}
          >
            <rect x={0} y={70} width={60} height={25} rx={5} fill="#3b82f6" />
            <rect
              x={10}
              y={60}
              width={35}
              height={15}
              rx={4}
              fill="#3b82f680"
            />
            <circle cx={12} cy={97} r={6} fill="#64748b" />
            <circle cx={48} cy={97} r={6} fill="#64748b" />
          </motion.g>

          {/* Deer */}
          <motion.g
            initial={{ opacity: 0 }}
            animate={animate ? { opacity: [0, 0, 1, 1, 0] } : {}}
            transition={{
              delay: 0.8,
              duration: 4,
              times: [0, 0.35, 0.4, 0.6, 0.7],
            }}
          >
            <text x={380} y={75} fontSize={30}>
              🦌
            </text>
          </motion.g>

          {/* Swerve marks */}
          <motion.path
            d="M 370 95 Q 360 85 350 95"
            fill="none"
            stroke="#ef4444"
            strokeWidth={2}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={animate ? { pathLength: 1, opacity: [0, 0, 1, 1] } : {}}
            transition={{ delay: 0.8, duration: 4, times: [0, 0.45, 0.5, 1] }}
          />
        </svg>
      </motion.div>

      {/* Phase cards */}
      <div className="flex gap-6 max-w-[700px]">
        {phases.map((phase, i) => (
          <motion.div
            key={phase.label}
            className="flex-1 rounded-xl border p-4 text-center"
            style={{
              backgroundColor: `${phase.color}10`,
              borderColor: `${phase.color}30`,
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={animate ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: phase.delay, duration: 0.5 }}
          >
            <div className="text-3xl mb-2">{phase.icon}</div>
            <div className="font-bold text-sm" style={{ color: phase.color }}>
              {phase.label}
            </div>
            <div className="text-white/50 text-xs mt-1">{phase.sublabel}</div>
          </motion.div>
        ))}
      </div>

      {/* Bottom formula */}
      <motion.div
        className="mt-8 flex items-center gap-3 text-lg"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ delay: 3.5, duration: 0.6 }}
      >
        <span className="text-blue-400 font-bold">AI = 90 %</span>
        <span className="text-white/30">+</span>
        <span className="text-emerald-400 font-bold">Vy = 10 %</span>
        <span className="text-white/30">=</span>
        <span className="text-white font-bold">💯</span>
      </motion.div>

      <SlideDescription
        animate={animate}
        text="AI zvládne 90 % rutinní práce. Ale těch kritických 10 % — neočekávané situace, etické otázky, finální rozhodnutí — potřebuje člověka. Autopilot bez řidiče je jen otázka času, než narazí."
      />
    </div>
  );
}
