import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";

const fakeCases = [
  {
    name: "Varghese v. China Southern Airlines",
    detail: "Does not exist in any legal database",
  },
  { name: "Shaboon v. EgyptAir", detail: "Completely fabricated case" },
  { name: "Petersen v. Iran Air", detail: "No record found anywhere" },
  { name: "Martinez v. Delta Airlines", detail: "Fictional citation" },
  { name: "Kim v. Avianca", detail: "Made up by ChatGPT" },
  { name: "Miller v. United Airlines", detail: "Never filed in any court" },
];

export default function MataVAviancaCase({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12">
      <motion.h2
        className="text-white text-3xl font-bold mb-2 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        Mata v. Avianca Airlines
      </motion.h2>
      <motion.p
        className="text-white/50 text-sm mb-10"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Lawyer used ChatGPT for legal research. It hallucinated 6 fake cases.
      </motion.p>

      <div className="w-full max-w-[750px] space-y-3">
        {fakeCases.map((c, i) => (
          <motion.div
            key={c.name}
            className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-lg px-5 py-3 relative overflow-hidden"
            initial={{ opacity: 0, x: -40 }}
            animate={animate ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5 + i * 0.2, duration: 0.4 }}
          >
            {/* Citation number */}
            <div className="text-white/20 font-mono text-xs w-6 shrink-0">
              [{i + 1}]
            </div>

            {/* Case name */}
            <div className="flex-1">
              <div className="text-white font-medium text-sm italic">
                {c.name}
              </div>
              <div className="text-white/40 text-xs">{c.detail}</div>
            </div>

            {/* FABRICATED stamp */}
            <motion.div
              className="shrink-0"
              initial={{ opacity: 0, scale: 0, rotate: -15 }}
              animate={animate ? { opacity: 1, scale: 1, rotate: -8 } : {}}
              transition={{
                delay: 1.2 + i * 0.15,
                duration: 0.3,
                type: "spring",
              }}
            >
              <div className="border-2 border-red-500 text-red-500 text-[10px] font-bold tracking-widest px-3 py-1 rounded-sm uppercase">
                Fabricated
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Outcome */}
      <motion.div
        className="mt-8 max-w-[750px] w-full p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 2.5, duration: 0.6 }}
      >
        <div className="text-red-400 font-bold text-sm">OUTCOME</div>
        <div className="text-white/70 text-sm mt-1">
          Lawyer sanctioned by federal judge. $5,000 fine. Cases dismissed.
        </div>
        <div className="text-white/40 text-xs mt-2">
          "Unprecedented circumstances" — Judge P. Kevin Castel, June 2023
        </div>
      </motion.div>
    </div>
  );
}
