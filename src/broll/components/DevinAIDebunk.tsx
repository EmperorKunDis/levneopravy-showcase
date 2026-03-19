import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";

const claims = [
  {
    claim: '"First AI Software Engineer"',
    reality: "An AI coding assistant with a chat interface and terminal",
    icon: "🤖",
  },
  {
    claim: '"Resolved real GitHub issues"',
    reality: "Demo issues were pre-prepared or trivially simple",
    icon: "🐛",
  },
  {
    claim: '"13.86% on SWE-bench"',
    reality:
      "Later analysis showed cherry-picked benchmarks and generous grading",
    icon: "📊",
  },
  {
    claim: '"Works autonomously for hours"',
    reality: "Often goes in circles, requires constant human correction",
    icon: "🔄",
  },
  {
    claim: '"$500M+ valuation"',
    reality: "Product still in limited beta. Real-world results mixed at best.",
    icon: "💰",
  },
];

export default function DevinAIDebunk({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12">
      <motion.h2
        className="text-white text-3xl font-bold mb-2 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        Devin AI — Claims vs Reality
      </motion.h2>
      <motion.p
        className="text-white/50 text-sm mb-10"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        The most hyped AI launch of 2024, debunked
      </motion.p>

      <div className="w-full max-w-[800px] space-y-4">
        {claims.map((item, i) => (
          <motion.div
            key={i}
            className="grid grid-cols-[1fr_auto_1fr] gap-4 items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={animate ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 + i * 0.2, duration: 0.4 }}
          >
            {/* Claim */}
            <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4 text-right">
              <div className="text-purple-300 text-xs font-bold tracking-wider mb-1">
                CLAIM
              </div>
              <div className="text-white font-medium text-sm">{item.claim}</div>
            </div>

            {/* Icon */}
            <motion.div
              className="text-2xl"
              initial={{ scale: 0 }}
              animate={animate ? { scale: 1 } : {}}
              transition={{ delay: 0.8 + i * 0.2, type: "spring" }}
            >
              {item.icon}
            </motion.div>

            {/* Reality */}
            <div className="bg-white/5 border border-white/10 rounded-lg p-4">
              <div className="text-white/40 text-xs font-bold tracking-wider mb-1">
                REALITY
              </div>
              <div className="text-white/70 text-sm">{item.reality}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
