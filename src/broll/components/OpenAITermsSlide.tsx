import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import ScreenshotSlide from "./ScreenshotSlide";

export default function OpenAITermsSlide({
  isActive,
  direction,
}: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  return (
    <ScreenshotSlide
      isActive={isActive}
      direction={direction}
      title="OpenAI Terms of Service"
      overlayText="Sekce 3 — Content"
      overlayColor="#fbbf24"
      description="Co se stane s daty, která zadáte do free ChatGPT? OpenAI je může použít k trénování modelů. Sekce 3 Terms of Service jasně říká: vaše vstupy a výstupy mohou být použity ke zlepšení služeb. Pro firemní data = nepřijatelné."
    >
      <div className="w-full max-w-[700px] text-left space-y-4">
        {/* Fake ToS content */}
        <motion.div
          className="text-white/30 text-xs leading-relaxed"
          initial={{ opacity: 0 }}
          animate={animate ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <div className="text-white/50 font-bold text-sm mb-3">
            Terms of Use — Effective: March 14, 2024
          </div>
          <p className="mb-3">
            2. <span className="text-white/40">Usage Requirements.</span> You
            may access and use the Services in accordance with these Terms. You
            will comply with all applicable laws...
          </p>
        </motion.div>

        {/* Highlighted section */}
        <motion.div
          className="relative rounded-lg border-2 border-yellow-500/50 bg-yellow-500/5 p-4"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={animate ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 1.2, duration: 0.5 }}
          style={{ boxShadow: "0 0 20px rgba(251, 191, 36, 0.1)" }}
        >
          <div className="text-yellow-400/80 font-bold text-sm mb-2">
            3. Content
          </div>
          <div className="text-white/60 text-xs leading-relaxed space-y-2">
            <p>
              <span className="text-yellow-300/70 font-medium">
                (a) Your Content.
              </span>{" "}
              You may provide input to the Services ("Input"), and receive
              output generated... ("Output"). Input and Output are collectively
              "Content."
            </p>
            <p>
              <span className="text-yellow-300/70 font-medium">
                (c) Use of Content to Improve Services.
              </span>{" "}
              We may use Content to provide, maintain, develop, and improve our
              Services...
            </p>
          </div>

          {/* Animated highlight marker */}
          <motion.div
            className="absolute -left-1 top-0 w-1 h-full bg-yellow-500 rounded-full"
            initial={{ scaleY: 0 }}
            animate={animate ? { scaleY: 1 } : {}}
            transition={{ delay: 1.5, duration: 0.5 }}
            style={{ transformOrigin: "top" }}
          />
        </motion.div>

        <motion.div
          className="text-white/30 text-xs leading-relaxed"
          initial={{ opacity: 0 }}
          animate={animate ? { opacity: 1 } : {}}
          transition={{ delay: 1.0 }}
        >
          <p>
            4. <span className="text-white/40">Fees and Payments.</span> You
            will pay all fees charged to your account...
          </p>
        </motion.div>

        {/* Warning callout */}
        <motion.div
          className="flex items-center gap-2 text-red-400/80 text-xs mt-4 p-2 rounded bg-red-500/5 border border-red-500/20"
          initial={{ opacity: 0, y: 10 }}
          animate={animate ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 2.0 }}
        >
          <span className="text-lg">⚠️</span>
          <span>Vaše firemní data mohou být použita k trénování AI modelů</span>
        </motion.div>
      </div>
    </ScreenshotSlide>
  );
}
