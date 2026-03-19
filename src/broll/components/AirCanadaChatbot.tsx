import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { airCanadaMessages, airCanadaVerdict } from "../data/chatData";
import { useTypingEffect } from "../hooks/useTypingEffect";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import SlideDescription from "./SlideDescription";

export default function AirCanadaChatbot({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);
  const { visibleMessages, isTyping, isDone } = useTypingEffect(
    airCanadaMessages,
    animate,
  );

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-8">
      <motion.h2
        className="text-white text-3xl font-bold mb-2 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        Chatbot Air Canada
      </motion.h2>
      <motion.p
        className="text-white/70 text-sm mb-8"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Když AI dá právně závaznou špatnou radu
      </motion.p>

      <div className="w-full max-w-[600px] bg-white/5 rounded-2xl p-6 space-y-4 border border-white/10">
        {/* Chat header */}
        <div className="flex items-center gap-3 pb-4 border-b border-white/10">
          <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center text-red-400 text-xs font-bold">
            AC
          </div>
          <div className="text-white/70 text-sm font-medium">
            Podpora Air Canada — Bot
          </div>
          <div className="ml-auto w-2 h-2 rounded-full bg-green-500" />
        </div>

        {/* Messages */}
        <div className="space-y-3 min-h-[280px]">
          {visibleMessages.map((msg, i) => (
            <motion.div
              key={i}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div
                className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-blue-500/20 text-blue-100 rounded-br-sm"
                    : "bg-white/10 text-white/80 rounded-bl-sm"
                }`}
              >
                {msg.text}
              </div>
            </motion.div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <motion.div
              className="flex justify-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="bg-white/10 px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1">
                {[0, 1, 2].map((dot) => (
                  <motion.div
                    key={dot}
                    className="w-2 h-2 bg-white/40 rounded-full"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      delay: dot * 0.2,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {/* Verdict */}
        {isDone && (
          <motion.div
            className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className="text-red-400 text-xs font-bold tracking-wider mb-1">
              {airCanadaVerdict.title}
            </div>
            <div className="text-white/80 text-sm leading-relaxed">
              {airCanadaVerdict.text}
            </div>
            <div className="text-red-400 text-lg font-bold mt-2">
              {airCanadaVerdict.amount}
            </div>
          </motion.div>
        )}
      </div>

      <SlideDescription
        animate={animate}
        delay={5}
        text="Air Canada musela zaplatit odškodné za falešný slib svého chatbota. Soud rozhodl, že firma zodpovídá za výstupy své AI — precedent ukazující právní rizika nasazení AI bez dostatečného testování a guardrails."
      />
    </div>
  );
}
