import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import SlideDescription from "./SlideDescription";

const reviews = [
  {
    product: "Humane AI Pin",
    reviewer: "MKBHD",
    quote: '"Nejhorší produkt, který jsem kdy recenzoval"',
    rating: "1/10",
    color: "#ef4444",
    detail: "699 $ + 24 $/měsíc předplatné. Pomalý, hřeje se, sotva funkční.",
  },
  {
    product: "Rabbit R1",
    reviewer: "The Verge",
    quote: '"Prostě to nefunguje"',
    rating: "3/10",
    color: "#f97316",
    detail: "Zařízení za 199 $, které umí méně než asistent ve vašem telefonu.",
  },
  {
    product: "Humane AI Pin",
    reviewer: "The Verge",
    quote: '"Ani zdaleka není hotový"',
    rating: "4/10",
    color: "#f97316",
    detail: "Laserový projektor nečitelný na slunci. 2 hodiny výdrž baterie.",
  },
  {
    product: "Rabbit R1",
    reviewer: "MKBHD",
    quote: '"Tohle je... vlastně jenom chatbot"',
    rating: "4/10",
    color: "#f97316",
    detail: "Slibovali LAM agenty. Dodali ChatGPT wrapper v oranžovém plastu.",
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
        AI hardware propadáky
      </motion.h2>
      <motion.p
        className="text-white/70 text-sm mb-10"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Když se hype setká s realitou — Humane AI Pin & Rabbit R1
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
              <span className="text-white/70 text-xs font-medium">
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
            <div className="text-white/60 text-xs mb-2">— {r.reviewer}</div>
            <div className="text-white/70 text-sm leading-relaxed">
              {r.detail}
            </div>
          </motion.div>
        ))}
      </div>

      <SlideDescription
        animate={animate}
        text="Humane AI Pin a Rabbit R1 jsou učebnicové příklady AI hype produktů — masivní marketing, obrovská očekávání, ale produkt, který nedělá nic lépe než telefon v kapse. Investoři nalili stovky milionů do řešení problémů, které neexistují."
      />
    </div>
  );
}
