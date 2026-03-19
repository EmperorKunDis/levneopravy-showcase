import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import SlideDescription from "./SlideDescription";

export default function AIReviewProcess({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  const steps = [
    {
      icon: "🤖",
      title: "AI generuje",
      items: ["Návrh textu", "Analýza dat", "Draft kódu"],
      color: "#3b82f6",
    },
    {
      icon: "🔍",
      title: "Člověk kontroluje",
      items: ["Fakta správně?", "Kontext OK?", "Kvalita dostatečná?"],
      color: "#f59e0b",
    },
    {
      icon: "🚀",
      title: "Publikace",
      items: ["Schváleno ✓", "Odesláno ✓", "Hotovo ✓"],
      color: "#22c55e",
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
        Human-in-the-Loop
      </motion.h2>
      <motion.p
        className="text-white/70 text-sm mb-12"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        AI pracuje, člověk rozhoduje — nejlepší z obou světů
      </motion.p>

      <div className="flex items-start gap-6 max-w-[900px]">
        {steps.map((step, si) => (
          <div key={step.title} className="flex items-start gap-6">
            <motion.div
              className="flex-1 flex flex-col items-center"
              initial={{ opacity: 0, y: 30 }}
              animate={animate ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + si * 0.5, duration: 0.5 }}
            >
              {/* Icon circle */}
              <motion.div
                className="w-20 h-20 rounded-full border-2 flex items-center justify-center mb-4"
                style={{
                  backgroundColor: `${step.color}10`,
                  borderColor: `${step.color}40`,
                }}
                initial={{ scale: 0.8 }}
                animate={animate ? { scale: 1 } : {}}
                transition={{ delay: 0.6 + si * 0.5, type: "spring" }}
              >
                <span className="text-3xl">{step.icon}</span>
              </motion.div>

              <div
                className="font-bold text-sm mb-3"
                style={{ color: step.color }}
              >
                {step.title}
              </div>

              <div className="space-y-2 w-full">
                {step.items.map((item, ii) => (
                  <motion.div
                    key={item}
                    className="text-center text-white/60 text-xs py-1.5 px-3 rounded-lg"
                    style={{ backgroundColor: `${step.color}08` }}
                    initial={{ opacity: 0 }}
                    animate={animate ? { opacity: 1 } : {}}
                    transition={{ delay: 0.8 + si * 0.5 + ii * 0.15 }}
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Arrow between steps */}
            {si < steps.length - 1 && (
              <motion.div
                className="text-white/20 text-2xl mt-8 flex-shrink-0"
                initial={{ opacity: 0 }}
                animate={animate ? { opacity: 1 } : {}}
                transition={{ delay: 1.0 + si * 0.5 }}
              >
                →
              </motion.div>
            )}
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <motion.div
        className="mt-10 w-full max-w-[500px]"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ delay: 2.5 }}
      >
        <div className="flex justify-between text-xs text-white/40 mb-2">
          <span>Rychlost AI</span>
          <span>Kvalita člověka</span>
        </div>
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{
              background: "linear-gradient(90deg, #3b82f6, #f59e0b, #22c55e)",
            }}
            initial={{ width: 0 }}
            animate={animate ? { width: "100%" } : {}}
            transition={{ delay: 2.8, duration: 1.5, ease: "easeOut" }}
          />
        </div>
      </motion.div>

      <SlideDescription
        animate={animate}
        text="Nejlepší AI workflow: robot generuje, člověk kontroluje, výsledek letí. Rychlost AI + úsudek člověka = kvalita, které ani jedno samo nedosáhne."
      />
    </div>
  );
}
