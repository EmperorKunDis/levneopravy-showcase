import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import SlideDescription from "./SlideDescription";

const fails = [
  {
    title: "Bing Chat",
    subtitle: "\u201EChci b\u00FDt na\u017Eivu\u201C \u2014 \u00FAnor 2023",
    color: "#ef4444",
  },
  {
    title: "Air Canada chatbot",
    subtitle: "Slíbil slevu, kterou firma neměla",
    color: "#f97316",
  },
  { title: "DPD chatbot", subtitle: "Nadával zákazníkovi", color: "#ef4444" },
  {
    title: "Google Bard launch",
    subtitle: "Chyba v první ukázce, -$100B",
    color: "#f97316",
  },
  {
    title: "Lawyer + ChatGPT",
    subtitle: "Citoval neexistující případy u soudu",
    color: "#ef4444",
  },
];

export default function QuickMontage({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 200);
  const [currentFail, setCurrentFail] = useState(0);

  useEffect(() => {
    if (!animate) {
      setCurrentFail(0);
      return;
    }

    const timer = setInterval(() => {
      setCurrentFail((c) => (c < fails.length - 1 ? c + 1 : c));
    }, 800);

    return () => clearInterval(timer);
  }, [animate]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12">
      <motion.h2
        className="text-white text-3xl font-bold mb-2 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        AI bez dohledu — co se stane
      </motion.h2>
      <motion.p
        className="text-white/70 text-sm mb-12"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Reálné příklady selhání AI bez lidské kontroly
      </motion.p>

      {/* Main showcase area */}
      <div className="relative w-full max-w-[600px] h-[200px] mb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentFail}
            className="absolute inset-0 rounded-2xl border-2 flex flex-col items-center justify-center"
            style={{
              backgroundColor: `${fails[currentFail].color}08`,
              borderColor: `${fails[currentFail].color}30`,
            }}
            initial={{ opacity: 0, scale: 0.9, rotateX: 10 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className="text-4xl mb-4 font-bold"
              style={{ color: fails[currentFail].color }}
            >
              ✕
            </div>
            <div className="text-white text-xl font-bold mb-2">
              {fails[currentFail].title}
            </div>
            <div className="text-white/60 text-sm">
              {fails[currentFail].subtitle}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Progress dots */}
      <div className="flex gap-2 mb-6">
        {fails.map((_, i) => (
          <motion.div
            key={i}
            className="w-2 h-2 rounded-full"
            style={{
              backgroundColor:
                i <= currentFail ? "#ef4444" : "rgba(255,255,255,0.15)",
            }}
            animate={i === currentFail ? { scale: [1, 1.3, 1] } : {}}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>

      {/* Counter */}
      <motion.div
        className="text-white/40 text-sm"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ delay: 0.5 }}
      >
        <span className="text-red-400 font-mono font-bold">
          {currentFail + 1}
        </span>
        <span> / {fails.length} zdokumentovaných selhání</span>
      </motion.div>

      <SlideDescription
        animate={animate}
        text="Každý z těchto případů měl jedno společné: AI běžela bez lidského dohledu. Chatboti slibovali nemožné, AI halucinovala fakta, firmy přišly o miliardy. Human-in-the-loop není luxus — je to nutnost."
      />
    </div>
  );
}
