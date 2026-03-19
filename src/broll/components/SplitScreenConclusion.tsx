import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import SlideDescription from "./SlideDescription";

export default function SplitScreenConclusion({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  const personas = [
    {
      title: "Skeptik",
      icon: "🙅",
      color: "#6b7280",
      bg: "#6b728010",
      quotes: [
        "\u201EAI je jen hype\u201C",
        "\u201ENikdy to nebude fungovat\u201C",
        "\u201EMy to nepot\u0159ebujeme\u201C",
      ],
    },
    {
      title: "Nadšenec",
      icon: "🚀",
      color: "#a855f7",
      bg: "#a855f710",
      quotes: [
        "\u201EAI zm\u011Bn\u00ED V\u0160ECHNO!\u201C",
        "\u201ENasad\u00EDme to v\u0161ude!\u201C",
        "\u201EKdo nem\u00E1 AI, prohr\u00E1l\u201C",
      ],
    },
    {
      title: "Ty (pragmatik)",
      icon: "🎯",
      color: "#22c55e",
      bg: "#22c55e10",
      quotes: [
        "\u201EKde AI d\u00E1v\u00E1 smysl?\u201C",
        "\u201EJak\u00FD je ROI?\u201C",
        "\u201EJak to propoj\u00EDm?\u201C",
      ],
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
        Tři přístupy k AI
      </motion.h2>
      <motion.p
        className="text-white/70 text-sm mb-12"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Který jste vy?
      </motion.p>

      <div className="flex gap-6 max-w-[900px] w-full items-stretch">
        {personas.map((p, pi) => (
          <motion.div
            key={p.title}
            className="flex-1 rounded-2xl border p-6 flex flex-col items-center relative overflow-hidden"
            style={{
              backgroundColor: p.bg,
              borderColor: `${p.color}30`,
            }}
            initial={{ opacity: 0, y: 30, scale: 1 }}
            animate={
              animate
                ? {
                    opacity: 1,
                    y: 0,
                    scale: pi === 2 ? 1.08 : 0.95,
                  }
                : {}
            }
            transition={{
              delay: 0.5 + pi * 0.3,
              duration: 0.6,
              scale: { delay: 2.5, duration: 0.8, type: "spring" },
            }}
          >
            <div className="text-4xl mb-4">{p.icon}</div>
            <div className="font-bold text-lg mb-4" style={{ color: p.color }}>
              {p.title}
            </div>
            <div className="space-y-2 w-full">
              {p.quotes.map((q, qi) => (
                <motion.div
                  key={q}
                  className="text-white/60 text-sm text-center py-1.5 px-3 rounded-lg"
                  style={{ backgroundColor: `${p.color}08` }}
                  initial={{ opacity: 0 }}
                  animate={animate ? { opacity: 1 } : {}}
                  transition={{ delay: 1.2 + pi * 0.3 + qi * 0.15 }}
                >
                  {q}
                </motion.div>
              ))}
            </div>

            {/* Winner glow for "Ty" */}
            {pi === 2 && (
              <motion.div
                className="absolute inset-0 pointer-events-none rounded-2xl"
                initial={{ opacity: 0 }}
                animate={animate ? { opacity: 1 } : {}}
                transition={{ delay: 2.5, duration: 1 }}
                style={{
                  boxShadow: `inset 0 0 40px ${p.color}15, 0 0 30px ${p.color}10`,
                }}
              />
            )}
          </motion.div>
        ))}
      </div>

      <SlideDescription
        animate={animate}
        text="Ani slepý odpor, ani bezhlavé nadšení. Pragmatický přístup: pochopte, kde AI skutečně pomáhá, změřte ROI, a nasaďte ji tam, kde má smysl. To je cesta k reálným výsledkům."
      />
    </div>
  );
}
