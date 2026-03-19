import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import {
  gpt4ExamScores,
  gpt4ExamTitle,
  gpt4ExamSubtitle,
} from "../data/examData";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import SlideDescription from "./SlideDescription";

export default function GPT4ExamScores({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-16">
      <motion.h2
        className="text-white text-3xl font-bold mb-2 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        {gpt4ExamTitle}
      </motion.h2>
      <motion.p
        className="text-white/70 text-sm mb-10"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {gpt4ExamSubtitle}
      </motion.p>

      <div className="w-full max-w-[800px] space-y-3">
        {gpt4ExamScores.map((item, i) => (
          <motion.div
            key={item.label}
            className="flex items-center gap-4"
            initial={{ opacity: 0, x: -30 }}
            animate={animate ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 + i * 0.1, duration: 0.4 }}
          >
            <div className="w-36 text-right text-white/70 text-sm shrink-0">
              {item.label}
            </div>
            <div className="flex-1 h-8 bg-white/5 rounded-full overflow-hidden relative">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: item.color }}
                initial={{ width: 0 }}
                animate={animate ? { width: `${item.value}%` } : {}}
                transition={{
                  duration: 1,
                  delay: 0.6 + i * 0.1,
                  ease: "easeOut",
                }}
              />
              <motion.span
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white text-xs font-bold"
                initial={{ opacity: 0 }}
                animate={animate ? { opacity: 1 } : {}}
                transition={{ delay: 1.2 + i * 0.1, duration: 0.3 }}
              >
                {item.value}. percentil
              </motion.span>
            </div>
          </motion.div>
        ))}
      </div>

      <SlideDescription
        animate={animate}
        text={`GPT-4 dosahuje impresivních výsledků ve standardizovaných testech \u2014 ale pozor na interpretaci. Testy měří specifické znalosti, ne porozumění. AI umí \u201Eprojít zkouškou\u201C a přitom nerozumět tomu, co říká. Benchmarky nejsou inteligence.`}
      />
    </div>
  );
}
