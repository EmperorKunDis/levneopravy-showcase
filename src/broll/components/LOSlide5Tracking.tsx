import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import { useSequentialReveal } from "../hooks/useSequentialReveal";
import SlideDescription from "./SlideDescription";
import { useState } from "react";

const steps = [
  { label: "Zakázka přijata", time: "Dnes 16:30", done: true, active: false },
  {
    label: "Řemeslník na cestě",
    time: "Zítra 13:45",
    done: true,
    active: false,
  },
  { label: "Práce zahájeny", time: "Zítra 14:00", done: false, active: true },
  { label: "Kontrola kvality", time: "\u2014", done: false, active: false },
  { label: "Dokončeno", time: "\u2014", done: false, active: false },
];

export default function LOSlide5Tracking({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);
  const visibleSteps = useSequentialReveal(5, animate, 300, 800);
  const [approved, setApproved] = useState(false);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12">
      {/* Main content row */}
      <div className="flex gap-8 max-w-[860px] w-full">
        {/* ---- LEFT: Timeline ---- */}
        <motion.div
          className="flex-[55] relative"
          initial={{ opacity: 0 }}
          animate={animate ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <span
            className="text-white/40 text-[10px] uppercase tracking-wider block mb-1"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            Telefon zákazníka
          </span>
          <h3
            className="text-[#1C1C24] text-xl mb-6"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 800,
              color: "#fff",
            }}
          >
            Průběh zakázky
          </h3>

          <div className="relative pl-8">
            {/* Vertical background line */}
            <div className="absolute left-[11px] top-2 bottom-2 w-[2px] bg-white/10 rounded-full" />

            {/* Animated progress fill */}
            <motion.div
              className="absolute left-[11px] top-2 w-[2px] rounded-full"
              style={{
                background: "linear-gradient(to bottom, #22c55e, #DF0001)",
              }}
              initial={{ height: 0 }}
              animate={animate ? { height: "52%" } : {}}
              transition={{ delay: 2.0, duration: 0.8, ease: "easeOut" }}
            />

            {/* Step nodes */}
            {steps.map((step, i) => (
              <motion.div
                key={step.label}
                className="flex items-center gap-4 mb-6 relative"
                initial={{ opacity: 0, x: -10 }}
                animate={i < visibleSteps ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.3 }}
              >
                {/* Node circle */}
                <div className="absolute left-[-20px] flex items-center justify-center">
                  {step.done ? (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" fill="#22c55e" />
                      <path
                        d="M8 12l3 3 5-5"
                        stroke="#fff"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : step.active ? (
                    <motion.div
                      className="relative flex items-center justify-center"
                      animate={animate ? { scale: [1, 1.3, 1] } : {}}
                      transition={{
                        delay: 2.5,
                        duration: 1.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 28 28"
                        fill="none"
                      >
                        <circle cx="14" cy="14" r="12" fill="#DF0001" />
                        <circle cx="14" cy="14" r="5" fill="#fff" />
                      </svg>
                    </motion.div>
                  ) : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <circle
                        cx="12"
                        cy="12"
                        r="10"
                        fill="none"
                        stroke="rgba(255,255,255,0.12)"
                        strokeWidth="2"
                      />
                    </svg>
                  )}
                </div>

                {/* Labels */}
                <div className="ml-3">
                  <span
                    className="text-white text-sm font-medium"
                    style={{ fontFamily: "'Open Sans', sans-serif" }}
                  >
                    {step.label}
                  </span>
                  <span
                    className="text-white/40 text-xs ml-3"
                    style={{ fontFamily: "'Open Sans', sans-serif" }}
                  >
                    {step.time}
                  </span>
                  {step.active && i < visibleSteps && (
                    <motion.span
                      className="ml-3 text-xs font-semibold text-[#DF0001] bg-[#DF0001]/10 border border-[#DF0001]/20 rounded-full px-2 py-0.5"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={animate ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 2.5, duration: 0.3 }}
                    >
                      Probíhá
                    </motion.span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ---- RIGHT: Upgrade notification card ---- */}
        <motion.div
          className="flex-[45] flex flex-col justify-center"
          initial={{ opacity: 0, x: 40 }}
          animate={animate ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 3.0, duration: 0.5 }}
        >
          <div
            className="rounded-2xl border border-white/10 p-6"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(0,0,0,0.2) 100%)",
              backdropFilter: "blur(12px)",
            }}
          >
            {/* Header */}
            <span
              className="text-white/40 text-[10px] uppercase tracking-wider block mb-2"
              style={{ fontFamily: "'Open Sans', sans-serif" }}
            >
              Notifikace v aplikaci
            </span>
            <h4
              className="text-white text-lg mb-4"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 800,
              }}
            >
              Návrh od řemeslníka
            </h4>

            {/* Arrow icon */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#DF0001]/10 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 19V5M5 12l7-7 7 7"
                    stroke="#DF0001"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span
                className="text-white/80 text-sm"
                style={{ fontFamily: "'Open Sans', sans-serif" }}
              >
                Tomáš H. navrhuje upgrade:
              </span>
            </div>

            {/* Detail box */}
            <motion.div
              className="rounded-lg border border-white/10 px-4 py-3 mb-4"
              style={{ background: "rgba(255,255,255,0.03)" }}
              initial={{ opacity: 0 }}
              animate={animate ? { opacity: 1 } : {}}
              transition={{ delay: 3.5, duration: 0.4 }}
            >
              <p
                className="text-white/70 text-sm"
                style={{ fontFamily: "'Open Sans', sans-serif" }}
              >
                Spánovací profily místo standardních
              </p>
              <p className="text-[#DF0001] text-sm font-semibold mt-1">
                +350 Kč
              </p>
            </motion.div>

            {/* New total */}
            <motion.p
              className="text-white text-lg font-bold mb-5"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
              initial={{ opacity: 0 }}
              animate={animate ? { opacity: 1 } : {}}
              transition={{ delay: 3.8, duration: 0.3 }}
            >
              Celkem: <span className="text-[#DF0001]">3 150 Kč</span>
            </motion.p>

            {/* Approve button */}
            <motion.button
              className="w-full py-3 text-white text-sm font-bold uppercase tracking-wider"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                background: approved ? "#22c55e" : "#DF0001",
                borderRadius: 0,
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={animate ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 4.0, duration: 0.3 }}
              onClick={() => setApproved(true)}
              whileTap={{ scale: 0.97 }}
            >
              {approved ? (
                <span className="flex items-center justify-center gap-2">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M8 12l3 3 5-5"
                      stroke="#fff"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  SCHVÁLENO
                </span>
              ) : (
                "SCHVÁLIT"
              )}
            </motion.button>
          </div>
        </motion.div>
      </div>

      <SlideDescription
        animate={animate}
        text="Průběh zakázky sledujete jako zásilku. Řemeslník může navrhnout upgrade nebo změnu — schválíte jedním klepnutím, vše transparentně."
        delay={4.5}
      />
    </div>
  );
}
