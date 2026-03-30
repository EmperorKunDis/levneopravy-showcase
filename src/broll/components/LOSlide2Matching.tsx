import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import { useSequentialReveal } from "../hooks/useSequentialReveal";
import SlideDescription from "./SlideDescription";

const workers = [
  {
    name: "Tomáš H.",
    spec: "Zedník",
    price: "350 Kč/h",
    rating: "4.9",
    distance: "1.2 km",
    best: true,
  },
  {
    name: "Pavel K.",
    spec: "Štukatér",
    price: "420 Kč/h",
    rating: "4.7",
    distance: "3.5 km",
    best: false,
  },
  {
    name: "Marek V.",
    spec: "Zedník",
    price: "380 Kč/h",
    rating: "4.6",
    distance: "5.1 km",
    best: false,
  },
];

function StarRating({ value }: { value: string }) {
  const num = parseFloat(value);
  const full = Math.floor(num);
  return (
    <div className="flex items-center gap-1">
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg key={i} width="10" height="10" viewBox="0 0 24 24">
            <path
              d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
              fill={i < full ? "#DF0001" : "none"}
              stroke={i < full ? "#DF0001" : "rgba(255,255,255,0.2)"}
              strokeWidth="1.5"
            />
          </svg>
        ))}
      </div>
      <span className="text-white/60 text-[10px] ml-0.5">{value}</span>
    </div>
  );
}

export default function LOSlide2Matching({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);
  const visibleWorkers = useSequentialReveal(3, animate, 400, 3000);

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
        AI matching řemeslníků
      </motion.h2>
      <motion.p
        className="text-sm mb-10"
        style={{ fontFamily: "'Open Sans', sans-serif", color: "#525252" }}
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Účtenka + profil + poloha = správný řemeslník
      </motion.p>

      <div className="relative flex flex-col items-center gap-6 max-w-[750px] w-full">
        {/* Three input factor icons */}
        <div className="flex items-center justify-center gap-16">
          {/* Receipt / material */}
          <motion.div
            className="flex flex-col items-center"
            initial={{ opacity: 0, y: -20 }}
            animate={animate ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            <div
              className="w-16 h-16 rounded-xl flex items-center justify-center"
              style={{
                background: "rgba(223,0,1,0.1)",
                border: "1px solid rgba(223,0,1,0.3)",
              }}
            >
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <rect
                  x="4"
                  y="2"
                  width="20"
                  height="24"
                  rx="3"
                  stroke="#DF0001"
                  strokeWidth="1.8"
                  fill="none"
                />
                <rect
                  x="8"
                  y="8"
                  width="12"
                  height="2"
                  rx="1"
                  fill="#DF0001"
                  opacity="0.6"
                />
                <rect
                  x="8"
                  y="13"
                  width="10"
                  height="2"
                  rx="1"
                  fill="#DF0001"
                  opacity="0.6"
                />
                <rect
                  x="8"
                  y="18"
                  width="8"
                  height="2"
                  rx="1"
                  fill="#DF0001"
                  opacity="0.6"
                />
              </svg>
            </div>
            <span
              className="text-xs mt-2 font-medium"
              style={{ color: "#DF0001" }}
            >
              Materiál
            </span>
          </motion.div>

          {/* User profile */}
          <motion.div
            className="flex flex-col items-center"
            initial={{ opacity: 0, y: -20 }}
            animate={animate ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7, duration: 0.4 }}
          >
            <div
              className="w-16 h-16 rounded-xl flex items-center justify-center"
              style={{
                background: "rgba(82,82,82,0.15)",
                border: "1px solid rgba(82,82,82,0.3)",
              }}
            >
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <circle
                  cx="14"
                  cy="10"
                  r="5"
                  stroke="#525252"
                  strokeWidth="1.8"
                  fill="none"
                />
                <path
                  d="M4 26C4 20 8 17 14 17C20 17 24 20 24 26"
                  stroke="#525252"
                  strokeWidth="1.8"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <span
              className="text-xs mt-2 font-medium"
              style={{ color: "#525252" }}
            >
              Profil
            </span>
          </motion.div>

          {/* GPS location with radiating circles */}
          <motion.div
            className="flex flex-col items-center relative"
            initial={{ opacity: 0, y: -20 }}
            animate={animate ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.9, duration: 0.4 }}
          >
            <div
              className="w-16 h-16 rounded-xl flex items-center justify-center relative"
              style={{
                background: "rgba(223,0,1,0.1)",
                border: "1px solid rgba(223,0,1,0.3)",
              }}
            >
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full"
                  style={{
                    width: 16 + i * 16,
                    height: 16 + i * 16,
                    border: "1px solid #DF0001",
                  }}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={
                    animate ? { opacity: [0.4, 0], scale: [0.8, 1.6] } : {}
                  }
                  transition={{
                    delay: 0.9 + i * 0.3,
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                />
              ))}
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path
                  d="M14 2C9 2 5 6 5 11C5 18 14 26 14 26C14 26 23 18 23 11C23 6 19 2 14 2Z"
                  stroke="#DF0001"
                  strokeWidth="1.8"
                  fill="none"
                />
                <circle
                  cx="14"
                  cy="11"
                  r="3"
                  stroke="#DF0001"
                  strokeWidth="1.5"
                  fill="none"
                />
              </svg>
            </div>
            <span
              className="text-xs mt-2 font-medium"
              style={{ color: "#DF0001" }}
            >
              Poloha
            </span>
          </motion.div>
        </div>

        {/* Converging lines to center matching engine */}
        <svg
          width="400"
          height="50"
          viewBox="0 0 400 50"
          fill="none"
          className="absolute top-[80px]"
          style={{ left: "50%", transform: "translateX(-50%)" }}
        >
          <motion.line
            x1="80"
            y1="0"
            x2="200"
            y2="50"
            stroke="#DF0001"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={animate ? { pathLength: 1, opacity: 0.5 } : {}}
            transition={{ delay: 1.2, duration: 0.6 }}
          />
          <motion.line
            x1="200"
            y1="0"
            x2="200"
            y2="50"
            stroke="#525252"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={animate ? { pathLength: 1, opacity: 0.5 } : {}}
            transition={{ delay: 1.4, duration: 0.6 }}
          />
          <motion.line
            x1="320"
            y1="0"
            x2="200"
            y2="50"
            stroke="#DF0001"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={animate ? { pathLength: 1, opacity: 0.5 } : {}}
            transition={{ delay: 1.6, duration: 0.6 }}
          />
        </svg>

        {/* Center matching engine */}
        <motion.div
          className="flex flex-col items-center mt-4"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={animate ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 2.0, duration: 0.5, type: "spring" }}
        >
          <motion.div
            className="w-20 h-20 rounded-full flex items-center justify-center"
            style={{
              background: "rgba(223,0,1,0.1)",
              border: "2px solid rgba(223,0,1,0.4)",
            }}
            animate={
              animate
                ? {
                    boxShadow: [
                      "0 0 0px rgba(223,0,1,0)",
                      "0 0 20px rgba(223,0,1,0.3)",
                      "0 0 0px rgba(223,0,1,0)",
                    ],
                  }
                : {}
            }
            transition={{ delay: 2.3, duration: 1.5, repeat: Infinity }}
          >
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <circle
                cx="18"
                cy="18"
                r="6"
                stroke="#DF0001"
                strokeWidth="2"
                fill="none"
              />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
                const rad = (angle * Math.PI) / 180;
                const x1 = 18 + Math.cos(rad) * 10;
                const y1 = 18 + Math.sin(rad) * 10;
                const x2 = 18 + Math.cos(rad) * 14;
                const y2 = 18 + Math.sin(rad) * 14;
                return (
                  <line
                    key={angle}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#DF0001"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                );
              })}
            </svg>
          </motion.div>
          <span
            className="text-xs mt-2 font-medium"
            style={{ color: "#DF0001" }}
          >
            AI Matching
          </span>
        </motion.div>

        {/* Worker cards */}
        <div className="flex items-end gap-5 mt-4">
          {workers.map((w, i) => (
            <motion.div
              key={w.name}
              className="relative"
              initial={{ opacity: 0, y: 30 }}
              animate={i < visibleWorkers ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, type: "spring" }}
            >
              {/* Best badge */}
              {w.best && (
                <motion.div
                  className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-bold tracking-wider px-3 py-1 rounded-full z-10"
                  style={{
                    background: "rgba(223,0,1,0.2)",
                    border: "1px solid rgba(223,0,1,0.4)",
                    color: "#DF0001",
                  }}
                  initial={{ opacity: 0, scale: 0.5, y: 10 }}
                  animate={
                    visibleWorkers >= 1 ? { opacity: 1, scale: 1, y: 0 } : {}
                  }
                  transition={{
                    delay: 3.5,
                    type: "spring",
                    stiffness: 300,
                    damping: 15,
                  }}
                >
                  NEJLEPŠÍ CENA
                </motion.div>
              )}
              <motion.div
                className="rounded-xl p-4 min-w-[190px]"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  backdropFilter: "blur(12px)",
                  border: w.best
                    ? "1.5px solid rgba(223,0,1,0.5)"
                    : "1px solid rgba(255,255,255,0.1)",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
                }}
                animate={
                  w.best && visibleWorkers >= 1
                    ? { scale: 1.05, boxShadow: "0 0 30px rgba(223,0,1,0.2)" }
                    : { scale: 1 }
                }
                transition={{ delay: 3.5, duration: 0.5 }}
              >
                {/* Avatar */}
                <div className="flex flex-col items-center mb-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(255,255,255,0.1)" }}
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <circle
                        cx="10"
                        cy="7"
                        r="3.5"
                        stroke="rgba(255,255,255,0.5)"
                        strokeWidth="1.5"
                        fill="none"
                      />
                      <path
                        d="M3 19C3 15 5.5 12.5 10 12.5C14.5 12.5 17 15 17 19"
                        stroke="rgba(255,255,255,0.5)"
                        strokeWidth="1.5"
                        fill="none"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <span
                    className="text-white font-bold text-sm mt-1"
                    style={{ fontFamily: "'Open Sans', sans-serif" }}
                  >
                    {w.name}
                  </span>
                  <span className="text-white/50 text-xs">{w.spec}</span>
                </div>
                {/* Price */}
                <div className="text-center mb-1">
                  <span
                    className="text-white text-lg font-bold"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {w.price}
                  </span>
                </div>
                {/* Distance */}
                <div className="flex items-center justify-center gap-1 mb-2">
                  <svg width="10" height="10" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M7 1C4.5 1 2.5 3 2.5 5.5C2.5 9 7 13 7 13C7 13 11.5 9 11.5 5.5C11.5 3 9.5 1 7 1Z"
                      stroke="rgba(255,255,255,0.4)"
                      strokeWidth="1.2"
                      fill="none"
                    />
                  </svg>
                  <span className="text-white/40 text-xs">{w.distance}</span>
                </div>
                {/* Rating */}
                <div className="flex justify-center">
                  <StarRating value={w.rating} />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
        <span className="text-white/40 text-[10px] mt-2">
          Telefon zákazníka — výsledky vyhledávání
        </span>
      </div>

      <SlideDescription
        animate={animate}
        text="Systém analyzuje materiál na účtence, váš profil a polohu. Z databáze najde nejbližší řemeslníky se správnou specializací — zedníky a štukatéry pro váš cement a štuk."
        delay={3.5}
      />
    </div>
  );
}
