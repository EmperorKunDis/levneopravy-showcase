import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import SlideDescription from "./SlideDescription";

const wrappers = [
  {
    name: "Jasper AI",
    price: "49 $/měs.",
    what: "GPT wrapper na marketingové texty",
    raised: "125 mil. $",
  },
  {
    name: "Copy.ai",
    price: "36 $/měs.",
    what: "GPT wrapper na obsah",
    raised: "13,9 mil. $",
  },
  {
    name: "Writesonic",
    price: "19 $/měs.",
    what: "GPT wrapper na články",
    raised: "2,6 mil. $",
  },
  {
    name: "Rytr",
    price: "9 $/měs.",
    what: "GPT wrapper na krátké texty",
    raised: "1,6 mil. $",
  },
];

const chatgpt = {
  name: "ChatGPT Plus",
  price: "20 $/měs.",
  features: [
    "GPT-4o",
    "DALL-E 3",
    "Prohlížení webu",
    "Interpret kódu",
    "Vlastní GPTs",
    "Vidění (Vision)",
    "Pluginy",
  ],
};

export default function GPTWrapperComparison({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12">
      <motion.h2
        className="text-white text-3xl font-bold mb-2 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        Problém GPT wrapperů
      </motion.h2>
      <motion.p
        className="text-white/70 text-sm mb-10"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Proč platit víc za míň?
      </motion.p>

      <div className="flex gap-8 items-start max-w-[900px] w-full">
        {/* Wrappers column */}
        <motion.div
          className="flex-1 space-y-3"
          initial={{ opacity: 0, x: -40 }}
          animate={animate ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <div className="text-white/40 text-xs font-bold tracking-wider mb-4 uppercase">
            GPT Wrappery
          </div>
          {wrappers.map((w, i) => (
            <motion.div
              key={w.name}
              className="bg-white/5 border border-white/10 rounded-lg p-4 relative"
              initial={{ opacity: 0, y: 20 }}
              animate={animate ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 + i * 0.15, duration: 0.4 }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-white font-medium">{w.name}</span>
                <span className="text-red-400 font-bold text-sm">
                  {w.price}
                </span>
              </div>
              <div className="text-white/60 text-xs">{w.what}</div>
              <div className="text-white/40 text-[10px] mt-1">
                Získali: {w.raised}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* VS */}
        <motion.div
          className="flex items-center justify-center self-center"
          initial={{ opacity: 0, scale: 0 }}
          animate={animate ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 1.2, duration: 0.4 }}
        >
          <div className="text-white/20 text-2xl font-bold">VS</div>
        </motion.div>

        {/* ChatGPT Plus */}
        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: 40 }}
          animate={animate ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <div className="text-white/40 text-xs font-bold tracking-wider mb-4 uppercase">
            Originál
          </div>
          <div className="bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border border-emerald-500/30 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-white text-xl font-bold">
                {chatgpt.name}
              </span>
              <span className="text-emerald-400 font-bold text-xl">
                {chatgpt.price}
              </span>
            </div>
            <div className="space-y-2">
              {chatgpt.features.map((f, i) => (
                <motion.div
                  key={f}
                  className="flex items-center gap-2 text-white/70 text-sm"
                  initial={{ opacity: 0, x: 10 }}
                  animate={animate ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 1.4 + i * 0.1, duration: 0.3 }}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {f}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Verdict */}
          <motion.div
            className="mt-4 text-center text-emerald-400/60 text-xs"
            initial={{ opacity: 0 }}
            animate={animate ? { opacity: 1 } : {}}
            transition={{ delay: 2.2, duration: 0.5 }}
          >
            Tohle všechno za míň než jeden wrapper
          </motion.div>
        </motion.div>
      </div>

      <SlideDescription
        animate={animate}
        text={`Desítky startupů získaly miliony na \u201EGPT wrappery\u201C \u2014 produkty, které jen obalují API OpenAI vlastním rozhraním. ChatGPT za 20 $ dělá totéž a víc. Mnoho z těchto firem čeká bolestivý konec \u2014 typický znak bubliny.`}
      />
    </div>
  );
}
