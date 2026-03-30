import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import SlideDescription from "./SlideDescription";

export default function LOSlide3Bids({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!animate) {
      setSent(false);
      return;
    }
    const timer = setTimeout(() => setSent(true), 4500);
    return () => clearTimeout(timer);
  }, [animate]);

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
        Řemeslník odeslal nabídku
      </motion.h2>
      <motion.p
        className="text-sm mb-8"
        style={{ fontFamily: "'Open Sans', sans-serif", color: "#525252" }}
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Pohled řemeslníka — zakázka, materiál, nabídka
      </motion.p>

      {/* Phone mockup — worker's app */}
      <motion.div
        className="flex flex-col items-center"
        initial={{ opacity: 0, y: 30 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <div className="relative">
          <svg width="260" height="480" viewBox="0 0 260 480" fill="none">
            {/* Phone body */}
            <rect
              x="2"
              y="2"
              width="256"
              height="476"
              rx="28"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="2"
              fill="rgba(255,255,255,0.04)"
            />
            {/* Notch */}
            <rect
              x="90"
              y="10"
              width="80"
              height="6"
              rx="3"
              fill="rgba(255,255,255,0.15)"
            />
            {/* Screen area */}
            <rect
              x="12"
              y="24"
              width="236"
              height="440"
              rx="6"
              fill="rgba(255,255,255,0.02)"
            />

            {/* Dark header bar */}
            <rect x="12" y="24" width="236" height="52" rx="6" fill="#1C1C24" />
            <text
              x="130"
              y="56"
              textAnchor="middle"
              fill="white"
              fontSize="14"
              fontFamily="'Montserrat', sans-serif"
              fontWeight="800"
            >
              Nová zakázka
            </text>
            {/* Red accent line under header */}
            <rect x="12" y="74" width="236" height="2" fill="#DF0001" />

            {/* Job card area */}
            <rect
              x="22"
              y="88"
              width="216"
              height="210"
              rx="10"
              fill="rgba(255,255,255,0.05)"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1"
            />

            {/* Material section header */}
            <text
              x="34"
              y="112"
              fill="rgba(255,255,255,0.5)"
              fontSize="9"
              fontFamily="'Open Sans', sans-serif"
            >
              MATERIÁL
            </text>
            {/* Material items */}
            <text
              x="34"
              y="130"
              fill="rgba(255,255,255,0.85)"
              fontSize="11"
              fontFamily="'Open Sans', sans-serif"
            >
              Cement 25kg, Štuk jemný 20kg
            </text>
            <text
              x="34"
              y="146"
              fill="rgba(255,255,255,0.85)"
              fontSize="11"
              fontFamily="'Open Sans', sans-serif"
            >
              Penetrace 5l
            </text>

            {/* Divider */}
            <rect
              x="34"
              y="160"
              width="192"
              height="1"
              fill="rgba(255,255,255,0.08)"
            />

            {/* Estimated area */}
            <text
              x="34"
              y="180"
              fill="rgba(255,255,255,0.5)"
              fontSize="9"
              fontFamily="'Open Sans', sans-serif"
            >
              ODHADOVANÁ PLOCHA
            </text>
            <text
              x="34"
              y="196"
              fill="rgba(255,255,255,0.85)"
              fontSize="12"
              fontFamily="'Open Sans', sans-serif"
            >
              ~15 m²
            </text>

            {/* Location row */}
            <rect
              x="34"
              y="212"
              width="192"
              height="1"
              fill="rgba(255,255,255,0.08)"
            />
            {/* GPS pin inline */}
            <path
              d="M42 232C42 228 39 225 36 225C33 225 30 228 30 232C30 236 36 241 36 241C36 241 42 236 42 232Z"
              stroke="#DF0001"
              strokeWidth="1.2"
              fill="none"
            />
            <circle
              cx="36"
              cy="231"
              r="1.5"
              stroke="#DF0001"
              strokeWidth="1"
              fill="none"
            />
            <text
              x="48"
              y="235"
              fill="rgba(255,255,255,0.85)"
              fontSize="11"
              fontFamily="'Open Sans', sans-serif"
            >
              1.2 km od vás
            </text>

            {/* Customer rating row */}
            <rect
              x="34"
              y="250"
              width="192"
              height="1"
              fill="rgba(255,255,255,0.08)"
            />
            <text
              x="34"
              y="270"
              fill="rgba(255,255,255,0.5)"
              fontSize="9"
              fontFamily="'Open Sans', sans-serif"
            >
              HODNOCENÍ ZÁKAZNÍKA
            </text>
            {/* Stars */}
            {[0, 1, 2, 3, 4].map((s) => (
              <path
                key={s}
                d={`M${42 + s * 16} 278l2.3 4.7 5.2 0.75-3.75 3.66 0.88 5.17L${42 + s * 16} 289.5l-4.63 2.83 0.88-5.17-3.75-3.66 5.2-0.75z`}
                fill={s < 4 ? "#DF0001" : "none"}
                stroke={s < 4 ? "#DF0001" : "rgba(255,255,255,0.2)"}
                strokeWidth="0.8"
              />
            ))}
            <text
              x="122"
              y="290"
              fill="rgba(255,255,255,0.6)"
              fontSize="10"
              fontFamily="'Open Sans', sans-serif"
            >
              4.8
            </text>

            {/* Offer form area */}
            <rect
              x="22"
              y="310"
              width="216"
              height="140"
              rx="10"
              fill="rgba(223,0,1,0.05)"
              stroke="rgba(223,0,1,0.15)"
              strokeWidth="1"
            />

            {/* Price field */}
            <text
              x="34"
              y="334"
              fill="rgba(255,255,255,0.5)"
              fontSize="9"
              fontFamily="'Open Sans', sans-serif"
            >
              VAŠE CENA
            </text>
            <rect
              x="34"
              y="340"
              width="120"
              height="28"
              rx="4"
              fill="rgba(255,255,255,0.08)"
              stroke="rgba(223,0,1,0.3)"
              strokeWidth="1"
            />
            <text
              x="46"
              y="359"
              fill="#DF0001"
              fontSize="14"
              fontFamily="'Montserrat', sans-serif"
              fontWeight="800"
            >
              2 800 Kč
            </text>

            {/* Date field */}
            <text
              x="166"
              y="334"
              fill="rgba(255,255,255,0.5)"
              fontSize="9"
              fontFamily="'Open Sans', sans-serif"
            >
              TERMÍN
            </text>
            <rect
              x="166"
              y="340"
              width="62"
              height="28"
              rx="4"
              fill="rgba(255,255,255,0.08)"
              stroke="rgba(255,255,255,0.15)"
              strokeWidth="1"
            />
            <text
              x="175"
              y="359"
              fill="rgba(255,255,255,0.85)"
              fontSize="10"
              fontFamily="'Open Sans', sans-serif"
            >
              Zítra 14:00
            </text>

            {/* Send button */}
            <rect
              x="34"
              y="382"
              width="192"
              height="42"
              rx="0"
              fill="#DF0001"
            />
            <text
              x="130"
              y="408"
              textAnchor="middle"
              fill="white"
              fontSize="12"
              fontFamily="'Montserrat', sans-serif"
              fontWeight="800"
              letterSpacing="1"
            >
              ODESLAT NABÍDKU
            </text>
          </svg>

          {/* Animated button pulse when sending */}
          <motion.div
            className="absolute rounded-none"
            style={{
              left: 34,
              top: 382,
              width: 192,
              height: 42,
              background: "#DF0001",
            }}
            animate={sent ? { scale: [1, 1.05, 1], opacity: [1, 0.8, 1] } : {}}
            transition={{ duration: 0.4 }}
          />

          {/* Checkmark overlay on button after send */}
          {sent && (
            <motion.div
              className="absolute flex items-center justify-center"
              style={{
                left: 34,
                top: 382,
                width: 192,
                height: 42,
                background: "#22c55e",
                borderRadius: 0,
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <motion.path
                  d="M4 11 L9 16 L18 6"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                />
              </svg>
              <span
                className="text-white text-xs font-bold ml-2"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                ODESLÁNO
              </span>
            </motion.div>
          )}
        </div>
        {/* Phone label */}
        <span
          className="text-white/40 text-[10px] mt-2 block text-center"
          style={{ fontFamily: "'Open Sans', sans-serif" }}
        >
          Telefon řemeslníka
        </span>
      </motion.div>

      {/* Confirmation text below phone */}
      <motion.div
        className="flex items-center gap-2 mt-4"
        initial={{ opacity: 0, y: 10 }}
        animate={sent ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.6, duration: 0.4 }}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <circle
            cx="10"
            cy="10"
            r="8"
            stroke="#22c55e"
            strokeWidth="1.8"
            fill="none"
          />
          <motion.path
            d="M6 10 L9 13 L14 7"
            stroke="#22c55e"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={sent ? { pathLength: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.8 }}
          />
        </svg>
        <span
          className="text-sm font-medium"
          style={{ color: "#22c55e", fontFamily: "'Open Sans', sans-serif" }}
        >
          Nabídka odeslána zákazníkovi
        </span>
      </motion.div>

      <SlideDescription
        animate={animate}
        text="Řemeslník vidí zakázku ve své aplikaci — materiál, plochu a vzdálenost. Odešle konkrétní nabídku s cenou a termínem. Žádné vyjednávání, přímá komunikace."
        delay={3.5}
      />
    </div>
  );
}
