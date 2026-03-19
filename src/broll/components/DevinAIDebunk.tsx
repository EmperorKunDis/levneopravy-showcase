import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import SlideDescription from "./SlideDescription";

const claims = [
  {
    claim: '"První AI softwarový inženýr"',
    reality: "AI asistent na kódování s chatovým rozhraním a terminálem",
    icon: "🤖",
  },
  {
    claim: '"Vyřešil reálné GitHub issues"',
    reality: "Demo issues byly předpřipravené nebo triviálně jednoduché",
    icon: "🐛",
  },
  {
    claim: '"13,86 % na SWE-bench"',
    reality:
      "Pozdější analýza ukázala cherry-picked benchmarky a velkorysé hodnocení",
    icon: "📊",
  },
  {
    claim: '"Pracuje autonomně celé hodiny"',
    reality: "Často se točí v kruhu, vyžaduje neustálé lidské opravy",
    icon: "🔄",
  },
  {
    claim: '"Valuace přes 500 mil. $"',
    reality:
      "Produkt stále v omezené betě. Reálné výsledky přinejlepším smíšené.",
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
        Devin AI — Sliby vs realita
      </motion.h2>
      <motion.p
        className="text-white/70 text-sm mb-10"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Nejhypovanější AI launch roku 2024, vyvrácený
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
                SLIB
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
              <div className="text-white/60 text-xs font-bold tracking-wider mb-1">
                REALITA
              </div>
              <div className="text-white/80 text-sm">{item.reality}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <SlideDescription
        animate={animate}
        text={`Devin AI byl prezentován jako \u201Eprvní AI softwarový inženýr\u201C. Komunita odhalila, že dema byla zmanipulovaná a benchmarky cherry-picked. Valuace přes 500 mil. $ na produkt, který stále nefunguje jak slíbeno \u2014 klasická AI bublina.`}
      />
    </div>
  );
}
