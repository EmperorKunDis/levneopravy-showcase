import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";

const reviews = [
  {
    product: "Humane AI Pin",
    reviewer: "MKBHD",
    quote: '"The Worst Product I\'ve Ever Reviewed"',
    rating: "1/10",
    color: "#ef4444",
    detail: "$699 + $24/mo subscription. Slow, hot, barely functional.",
  },
  {
    product: "Rabbit R1",
    reviewer: "The Verge",
    quote: '"It just doesn\'t work"',
    rating: "3/10",
    color: "#f97316",
    detail: "$199 device that does less than your phone's assistant.",
  },
  {
    product: "Humane AI Pin",
    reviewer: "The Verge",
    quote: '"Not even close to ready"',
    rating: "4/10",
    color: "#f97316",
    detail: "Laser projector unreadable in sunlight. 2-hour battery life.",
  },
  {
    product: "Rabbit R1",
    reviewer: "MKBHD",
    quote: '"This thing is... basically a chatbot"',
    rating: "4/10",
    color: "#f97316",
    detail:
      "Promised LAM agents. Delivered a ChatGPT wrapper in orange plastic.",
  },
];

export default function HumaneRabbitReview({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12">
      <motion.h2
        className="text-white text-3xl font-bold mb-2 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        AI Hardware Flops
      </motion.h2>
      <motion.p
        className="text-white/50 text-sm mb-10"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        When hype meets reality — Humane AI Pin & Rabbit R1
      </motion.p>

      <div className="grid grid-cols-2 gap-6 max-w-[850px] w-full">
        {reviews.map((r, i) => (
          <motion.div
            key={i}
            className="bg-white/5 border border-white/10 rounded-xl p-5 relative overflow-hidden"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={animate ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{
              delay: 0.4 + i * 0.2,
              duration: 0.5,
              ease: "easeOut",
            }}
          >
            <div
              className="absolute top-0 left-0 w-full h-1"
              style={{ backgroundColor: r.color }}
            />
            <div className="flex items-center justify-between mb-3">
              <span className="text-white/50 text-xs font-medium">
                {r.product}
              </span>
              <span
                className="text-xs font-bold px-2 py-0.5 rounded"
                style={{ color: r.color, backgroundColor: `${r.color}20` }}
              >
                {r.rating}
              </span>
            </div>
            <div className="text-white text-lg font-semibold mb-2 leading-snug">
              {r.quote}
            </div>
            <div className="text-white/40 text-xs mb-2">— {r.reviewer}</div>
            <div className="text-white/50 text-sm leading-relaxed">
              {r.detail}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
