import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import { useSequentialReveal } from "../hooks/useSequentialReveal";
import SlideDescription from "./SlideDescription";

const receiptItems = [
  { name: "Cement 25kg", price: "189 Kč" },
  { name: "Štuk jemný 20kg", price: "245 Kč" },
  { name: "Penetrace 5l", price: "159 Kč" },
];

export default function LOSlide1Upload({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);
  const visibleItems = useSequentialReveal(5, animate, 400, 2000);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12">
      {/* Title */}
      <motion.h2
        className="text-white text-3xl mb-2 tracking-tight"
        style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 800 }}
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        Zákazník nahraje účtenku
      </motion.h2>
      <motion.p
        className="text-sm mb-10"
        style={{ fontFamily: "'Open Sans', sans-serif", color: "#525252" }}
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Vyfoťte účtenku z OBI, Bauhausu nebo stavebnin — rozpoznání během sekund
      </motion.p>

      <div className="flex items-start gap-8 max-w-[860px]">
        {/* Left — Phone mockup with camera scanning receipt */}
        <motion.div
          className="flex flex-col items-center"
          initial={{ opacity: 0, x: -30 }}
          animate={animate ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <div className="relative">
            <svg width="180" height="320" viewBox="0 0 180 320" fill="none">
              {/* Phone body */}
              <rect
                x="2"
                y="2"
                width="176"
                height="316"
                rx="20"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="2"
                fill="rgba(255,255,255,0.05)"
              />
              {/* Notch */}
              <rect
                x="58"
                y="8"
                width="64"
                height="6"
                rx="3"
                fill="rgba(255,255,255,0.15)"
              />
              {/* Screen area */}
              <rect
                x="10"
                y="22"
                width="160"
                height="280"
                rx="4"
                fill="rgba(255,255,255,0.03)"
              />
              {/* Camera viewfinder area */}
              <rect
                x="16"
                y="28"
                width="148"
                height="200"
                rx="4"
                fill="rgba(223,0,1,0.03)"
                stroke="rgba(223,0,1,0.15)"
                strokeWidth="1"
                strokeDasharray="6 3"
              />
              {/* Corner brackets — top left */}
              <path
                d="M24 40 L24 32 L32 32"
                stroke="#DF0001"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Corner brackets — top right */}
              <path
                d="M156 40 L156 32 L148 32"
                stroke="#DF0001"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Corner brackets — bottom left */}
              <path
                d="M24 220 L24 228 L32 228"
                stroke="#DF0001"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Corner brackets — bottom right */}
              <path
                d="M156 220 L156 228 L148 228"
                stroke="#DF0001"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Receipt inside viewfinder */}
              <rect
                x="40"
                y="50"
                width="100"
                height="160"
                rx="3"
                fill="rgba(255,255,255,0.08)"
              />
              {/* Receipt header */}
              <rect
                x="60"
                y="60"
                width="60"
                height="4"
                rx="1"
                fill="rgba(255,255,255,0.25)"
              />
              {/* Receipt lines */}
              <rect
                x="50"
                y="76"
                width="80"
                height="3"
                rx="1"
                fill="rgba(255,255,255,0.15)"
              />
              <rect
                x="50"
                y="88"
                width="78"
                height="3"
                rx="1"
                fill="rgba(255,255,255,0.15)"
              />
              <rect
                x="50"
                y="100"
                width="70"
                height="3"
                rx="1"
                fill="rgba(255,255,255,0.15)"
              />
              {/* Separator */}
              <rect
                x="50"
                y="118"
                width="80"
                height="1"
                rx="0.5"
                fill="rgba(255,255,255,0.1)"
              />
              {/* Total line — brand red */}
              <rect
                x="50"
                y="130"
                width="80"
                height="4"
                rx="1"
                fill="rgba(223,0,1,0.5)"
              />
              {/* Shutter button */}
              <circle
                cx="90"
                cy="290"
                r="18"
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="2"
                fill="none"
              />
              <circle cx="90" cy="290" r="14" fill="rgba(223,0,1,0.25)" />
            </svg>
            {/* Animated scan line */}
            <motion.div
              className="absolute left-[16px] w-[148px] h-[2px] rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, transparent, #DF0001, transparent)",
              }}
              initial={{ opacity: 0, y: 28 }}
              animate={
                animate ? { opacity: [0, 1, 1, 0], y: [28, 228, 28, 28] } : {}
              }
              transition={{
                delay: 0.8,
                duration: 2.5,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </div>
          <span
            className="text-white/60 text-xs mt-2 font-medium"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            Naskenovat
          </span>
          <span className="text-white/40 text-[10px] mt-1">
            Telefon zákazníka
          </span>
        </motion.div>

        {/* Arrow */}
        <motion.div
          className="mt-32"
          initial={{ opacity: 0 }}
          animate={animate ? { opacity: 1 } : {}}
          transition={{ delay: 1.2, duration: 0.4 }}
        >
          <motion.svg
            width="50"
            height="20"
            viewBox="0 0 50 20"
            fill="none"
            animate={animate ? { opacity: [0.3, 0.7, 0.3] } : {}}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <path
              d="M2 10 L38 10 M32 4 L38 10 L32 16"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        </motion.div>

        {/* Right — Extracted data card (glassmorphism) */}
        <motion.div
          className="mt-8 flex flex-col gap-4"
          initial={{ opacity: 0, x: 30 }}
          animate={animate ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 1.5, duration: 0.5 }}
        >
          {/* Recognized items card */}
          <div
            className="rounded-xl p-5 min-w-[280px]"
            style={{
              background: "rgba(255,255,255,0.05)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(223,0,1,0.2)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
            }}
          >
            <div className="flex items-center gap-2 mb-4">
              <svg width="8" height="8" viewBox="0 0 8 8">
                <circle cx="4" cy="4" r="4" fill="#22c55e" />
              </svg>
              <span
                className="text-white/80 text-sm font-medium"
                style={{ fontFamily: "'Open Sans', sans-serif" }}
              >
                Rozpoznané položky
              </span>
            </div>

            {receiptItems.map((item, i) => (
              <motion.div
                key={item.name}
                className="flex justify-between text-white/70 text-sm font-mono py-1"
                initial={{ opacity: 0, x: 10 }}
                animate={i < visibleItems ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.3 }}
              >
                <span>{item.name}</span>
                <span className="text-white/30 mx-2">{"........"}</span>
                <span>{item.price}</span>
              </motion.div>
            ))}

            {/* Total */}
            <motion.div
              className="flex justify-between text-sm font-mono pt-2 mt-2 border-t border-white/10"
              initial={{ opacity: 0, x: 10 }}
              animate={visibleItems >= 4 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4 }}
            >
              <span className="font-bold" style={{ color: "#DF0001" }}>
                Celkem:
              </span>
              <motion.span
                className="font-bold"
                style={{ color: "#DF0001" }}
                animate={visibleItems >= 4 ? { scale: [1, 1.15, 1] } : {}}
                transition={{ delay: 0.3, duration: 0.4 }}
              >
                593 Kč
              </motion.span>
            </motion.div>
          </div>

          {/* Status indicators */}
          <motion.div
            className="flex flex-col gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={visibleItems >= 5 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
          >
            {/* GPS location */}
            <div
              className="flex items-center gap-3 rounded-lg px-4 py-2.5"
              style={{
                background: "rgba(223,0,1,0.06)",
                border: "1px solid rgba(223,0,1,0.15)",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2C8 2 5 5.5 5 9.5C5 15 12 22 12 22C12 22 19 15 19 9.5C19 5.5 16 2 12 2Z"
                  stroke="#DF0001"
                  strokeWidth="1.8"
                  fill="none"
                />
                <circle
                  cx="12"
                  cy="9.5"
                  r="2.5"
                  stroke="#DF0001"
                  strokeWidth="1.5"
                  fill="none"
                />
              </svg>
              <span
                className="text-white/80 text-sm"
                style={{ fontFamily: "'Open Sans', sans-serif" }}
              >
                Praha 9 — Prosek
              </span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                className="ml-auto"
              >
                <circle
                  cx="7"
                  cy="7"
                  r="6"
                  stroke="#22c55e"
                  strokeWidth="1.5"
                  fill="none"
                />
                <path
                  d="M4 7 L6 9 L10 5"
                  stroke="#22c55e"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Verified profile */}
            <div
              className="flex items-center gap-3 rounded-lg px-4 py-2.5"
              style={{
                background: "rgba(223,0,1,0.06)",
                border: "1px solid rgba(223,0,1,0.15)",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle
                  cx="12"
                  cy="8"
                  r="4.5"
                  stroke="#DF0001"
                  strokeWidth="1.8"
                  fill="none"
                />
                <path
                  d="M4 22C4 17 7.5 14 12 14C16.5 14 20 17 20 22"
                  stroke="#DF0001"
                  strokeWidth="1.8"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
              <span
                className="text-white/80 text-sm"
                style={{ fontFamily: "'Open Sans', sans-serif" }}
              >
                Ověřený profil
              </span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                className="ml-auto"
              >
                <circle
                  cx="7"
                  cy="7"
                  r="6"
                  stroke="#22c55e"
                  strokeWidth="1.5"
                  fill="none"
                />
                <path
                  d="M4 7 L6 9 L10 5"
                  stroke="#22c55e"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <SlideDescription
        animate={animate}
        text="Vyfoťte účtenku z OBI, Bauhausu nebo stavebnin. Aplikace automaticky rozpozná materiál, ceny a vaši polohu — žádné ruční vyplňování."
        delay={3.5}
      />
    </div>
  );
}
