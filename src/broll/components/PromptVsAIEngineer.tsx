import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";

const timeline = [
  {
    year: "2023",
    role: "Prompt Engineer",
    description:
      "Write better prompts, get better results. $300K salaries posted on LinkedIn.",
    hype: 95,
    color: "#ef4444",
    status: "PEAK HYPE",
  },
  {
    year: "2024",
    role: "AI Engineer",
    description:
      "Build RAG pipelines, fine-tune models, integrate APIs. Actual engineering required.",
    hype: 60,
    color: "#f59e0b",
    status: "REALITY CHECK",
  },
  {
    year: "2025",
    role: "ML / Software Engineer",
    description:
      "AI becomes a tool, not a title. Engineers who understand fundamentals + AI win.",
    hype: 35,
    color: "#22c55e",
    status: "NORMALIZATION",
  },
  {
    year: "2026",
    role: "Engineer (with AI)",
    description:
      "Every engineer uses AI. 'AI Engineer' becomes as redundant as 'Internet Engineer'.",
    hype: 15,
    color: "#3b82f6",
    status: "INTEGRATION",
  },
];

export default function PromptVsAIEngineer({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-16">
      <motion.h2
        className="text-white text-3xl font-bold mb-2 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        The "AI Engineer" Evolution
      </motion.h2>
      <motion.p
        className="text-white/50 text-sm mb-12"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        From prompt whisperer to actually useful
      </motion.p>

      <div className="w-full max-w-[800px] relative">
        {/* Timeline line */}
        <motion.div
          className="absolute left-[60px] top-0 w-0.5 bg-white/10"
          initial={{ height: 0 }}
          animate={animate ? { height: "100%" } : {}}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />

        <div className="space-y-8">
          {timeline.map((item, i) => (
            <motion.div
              key={item.year}
              className="flex items-start gap-6 relative"
              initial={{ opacity: 0, x: -30 }}
              animate={animate ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.3, duration: 0.5 }}
            >
              {/* Year badge */}
              <div className="w-[120px] shrink-0 flex items-center gap-3">
                <span className="text-white font-bold text-lg">
                  {item.year}
                </span>
                <div
                  className="w-3 h-3 rounded-full border-2 relative z-10"
                  style={{
                    borderColor: item.color,
                    backgroundColor: `${item.color}40`,
                  }}
                />
              </div>

              {/* Content */}
              <div className="flex-1 bg-white/5 border border-white/10 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-white font-semibold">{item.role}</span>
                  <span
                    className="text-[10px] font-bold tracking-wider px-2 py-0.5 rounded"
                    style={{
                      color: item.color,
                      backgroundColor: `${item.color}15`,
                    }}
                  >
                    {item.status}
                  </span>
                </div>
                <div className="text-white/60 text-sm mb-3">
                  {item.description}
                </div>

                {/* Hype meter */}
                <div className="flex items-center gap-2">
                  <span className="text-white/30 text-xs">Hype</span>
                  <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: item.color }}
                      initial={{ width: 0 }}
                      animate={animate ? { width: `${item.hype}%` } : {}}
                      transition={{ duration: 0.8, delay: 0.8 + i * 0.3 }}
                    />
                  </div>
                  <span className="text-white/30 text-xs w-8">
                    {item.hype}%
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
