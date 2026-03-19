import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import SlideDescription from "./SlideDescription";
import { badPrompt, goodPrompt } from "../data/promptData";

function useTypewriter(
  text: string,
  isActive: boolean,
  delay: number,
  speed = 30,
) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    if (!isActive) {
      setDisplayed("");
      return;
    }

    let i = 0;
    let timer: ReturnType<typeof setTimeout>;

    const startTimer = setTimeout(() => {
      const type = () => {
        if (i < text.length) {
          setDisplayed(text.slice(0, i + 1));
          i++;
          timer = setTimeout(type, speed);
        }
      };
      type();
    }, delay);

    return () => {
      clearTimeout(startTimer);
      clearTimeout(timer);
    };
  }, [text, isActive, delay, speed]);

  return displayed;
}

export default function PromptComparison({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  const badPromptText = useTypewriter(badPrompt.prompt, animate, 800, 40);
  const badResponseText = useTypewriter(badPrompt.response, animate, 2500, 15);
  const goodPromptText = useTypewriter(goodPrompt.prompt, animate, 800, 25);
  const goodResponseText = useTypewriter(
    goodPrompt.response,
    animate,
    4000,
    20,
  );

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12">
      <motion.h2
        className="text-white text-3xl font-bold mb-2 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        Prompt je všechno
      </motion.h2>
      <motion.p
        className="text-white/70 text-sm mb-10"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Stejný model, dramaticky jiný výsledek
      </motion.p>

      <div className="flex gap-8 max-w-[1000px] w-full">
        {/* Bad prompt side */}
        <motion.div
          className="flex-1 rounded-2xl border border-red-500/20 bg-red-500/5 p-5 flex flex-col"
          initial={{ opacity: 0, x: -30 }}
          animate={animate ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <div className="text-red-400 font-bold text-sm mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500" />
            Špatný prompt
          </div>
          <div className="bg-black/40 rounded-lg p-3 mb-3 min-h-[60px]">
            <p className="text-white/80 text-sm font-mono">
              {badPromptText}
              <motion.span
                className="inline-block w-0.5 h-4 bg-white/60 ml-0.5 align-middle"
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
            </p>
          </div>
          <div className="text-white/40 text-xs mb-2">Odpověď:</div>
          <div className="bg-black/20 rounded-lg p-3 flex-1 min-h-[100px]">
            <p className="text-white/60 text-xs leading-relaxed whitespace-pre-wrap">
              {badResponseText}
            </p>
          </div>
          <motion.div
            className="mt-3 text-center text-red-400/80 text-xs font-medium"
            initial={{ opacity: 0 }}
            animate={animate ? { opacity: 1 } : {}}
            transition={{ delay: 4 }}
          >
            😴 Generický, nepoužitelný výstup
          </motion.div>
        </motion.div>

        {/* Good prompt side */}
        <motion.div
          className="flex-1 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5 flex flex-col"
          initial={{ opacity: 0, x: 30 }}
          animate={animate ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <div className="text-emerald-400 font-bold text-sm mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Dobrý prompt
          </div>
          <div className="bg-black/40 rounded-lg p-3 mb-3 min-h-[60px]">
            <p className="text-white/80 text-sm font-mono">
              {goodPromptText}
              <motion.span
                className="inline-block w-0.5 h-4 bg-white/60 ml-0.5 align-middle"
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
            </p>
          </div>
          <div className="text-white/40 text-xs mb-2">Odpověď:</div>
          <div className="bg-black/20 rounded-lg p-3 flex-1 min-h-[100px]">
            <p className="text-emerald-300/80 text-xs leading-relaxed whitespace-pre-wrap">
              {goodResponseText}
            </p>
          </div>
          <motion.div
            className="mt-3 text-center text-emerald-400/80 text-xs font-medium"
            initial={{ opacity: 0 }}
            animate={animate ? { opacity: 1 } : {}}
            transition={{ delay: 5.5 }}
          >
            🎯 Přesný, okamžitě použitelný výstup
          </motion.div>
        </motion.div>
      </div>

      <SlideDescription
        animate={animate}
        text="AI není kouzelná koule — je to nástroj, který potřebuje přesné instrukce. Špatný prompt = špatný výstup. Investujte čas do naučení se promptovat: role, kontext, formát, omezení."
      />
    </div>
  );
}
