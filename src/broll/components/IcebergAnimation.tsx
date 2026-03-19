import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import SlideDescription from "./SlideDescription";

const visibleItems = ["ChatGPT", "Midjourney", "GitHub Copilot"];

const hiddenLayers = [
  { depth: 1, items: ["Prompt Engineering", "Integrace API", "Fine-tuning"] },
  { depth: 2, items: ["Čištění dat", "Evaluace modelů", "RAG pipeline"] },
  { depth: 3, items: ["Infrastruktura", "Náklady na GPU", "Monitoring"] },
  { depth: 4, items: ["Testování biasu", "Red-teaming", "Compliance"] },
  { depth: 5, items: ["RLHF trénink", "Labelování dat", "Anotační týmy"] },
];

export default function IcebergAnimation({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12 relative overflow-hidden">
      <motion.h2
        className="text-white text-3xl font-bold mb-2 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        AI Ledovec
      </motion.h2>
      <motion.p
        className="text-white/70 text-sm mb-8"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Co lidé vidí vs co to skutečně obnáší
      </motion.p>

      <div className="relative w-full max-w-[700px]">
        {/* Water line */}
        <motion.div
          className="absolute left-0 right-0 h-px bg-blue-400/40"
          style={{ top: "120px" }}
          initial={{ scaleX: 0 }}
          animate={animate ? { scaleX: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
        />
        <motion.div
          className="absolute left-4 text-blue-400/50 text-xs"
          style={{ top: "108px" }}
          initial={{ opacity: 0 }}
          animate={animate ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          HLADINA
        </motion.div>

        {/* Visible tip */}
        <motion.div
          className="flex justify-center gap-4 mb-8 pt-4"
          initial={{ opacity: 0, y: -20 }}
          animate={animate ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          {visibleItems.map((item, i) => (
            <motion.div
              key={item}
              className="bg-gradient-to-b from-cyan-400/20 to-cyan-400/10 border border-cyan-400/30 rounded-lg px-5 py-3 text-cyan-300 text-sm font-medium"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={animate ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.8 + i * 0.15, type: "spring" }}
              style={{
                boxShadow: "0 0 20px rgba(34, 211, 238, 0.1)",
              }}
            >
              {item}
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center text-white/40 text-xs mb-2 mt-8">
          „Prostě použij ChatGPT" ^
        </div>

        {/* Hidden layers */}
        <div className="space-y-3 mt-6">
          {hiddenLayers.map((layer, li) => (
            <motion.div
              key={li}
              className="flex justify-center gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={animate ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.2 + li * 0.3, duration: 0.5 }}
            >
              {layer.items.map((item) => (
                <div
                  key={item}
                  className="border rounded-lg px-4 py-2 text-xs font-medium"
                  style={{
                    borderColor: `rgba(255,255,255,${0.15 - li * 0.02})`,
                    backgroundColor: `rgba(255,255,255,${0.04 - li * 0.005})`,
                    color: `rgba(255,255,255,${0.6 - li * 0.08})`,
                  }}
                >
                  {item}
                </div>
              ))}
            </motion.div>
          ))}
        </div>

        {/* Depth indicator */}
        <motion.div
          className="absolute -right-2 top-[130px] bottom-0 w-px bg-gradient-to-b from-blue-400/20 to-transparent"
          initial={{ scaleY: 0 }}
          animate={animate ? { scaleY: 1 } : {}}
          transition={{ delay: 1.5, duration: 1.5 }}
          style={{ transformOrigin: "top" }}
        />
      </div>

      <SlideDescription
        animate={animate}
        text="Veřejnost vidí ChatGPT a myslí si, že AI je jednoduché. Pod povrchem je obrovská infrastruktura — čištění dat, trénink, monitoring, compliance. Podcenění této složitosti je důvod, proč tolik AI projektů selhává."
      />
    </div>
  );
}
