import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import { useSequentialReveal } from "../hooks/useSequentialReveal";
import { useCountUp } from "../hooks/useCountUp";
import SlideDescription from "./SlideDescription";

const F = {
  h: "'Montserrat', sans-serif" as const,
  b: "'Open Sans', sans-serif" as const,
};

function CheckIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M5 13l4 4L19 7"
        stroke="#22c55e"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CameraIcon({ done }: { done: boolean }) {
  return (
    <div
      className="relative flex items-center justify-center rounded-lg"
      style={{
        width: 48,
        height: 48,
        backgroundColor: done
          ? "rgba(34,197,94,0.08)"
          : "rgba(255,255,255,0.04)",
        border: `1px solid ${done ? "rgba(34,197,94,0.25)" : "rgba(255,255,255,0.08)"}`,
      }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect
          x="2"
          y="6"
          width="20"
          height="14"
          rx="2"
          stroke={done ? "#22c55e" : "#525252"}
          strokeWidth="1.5"
        />
        <circle
          cx="12"
          cy="13"
          r="3"
          stroke={done ? "#22c55e" : "#525252"}
          strokeWidth="1.5"
        />
        <path
          d="M8 6l1-3h6l1 3"
          stroke={done ? "#22c55e" : "#525252"}
          strokeWidth="1.5"
        />
      </svg>
      {done && (
        <div className="absolute -top-1 -right-1">
          <CheckIcon size={12} />
        </div>
      )}
    </div>
  );
}

function DocIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <rect
        x="4"
        y="2"
        width="16"
        height="20"
        rx="2"
        stroke="#525252"
        strokeWidth="1.5"
      />
      <line x1="8" y1="8" x2="16" y2="8" stroke="#525252" strokeWidth="1" />
      <line x1="8" y1="11" x2="16" y2="11" stroke="#525252" strokeWidth="1" />
      <line x1="8" y1="14" x2="13" y2="14" stroke="#525252" strokeWidth="1" />
    </svg>
  );
}

function StarFill({ filled }: { filled: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24">
      <path
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
        fill={filled ? "#DF0001" : "none"}
        stroke={filled ? "#DF0001" : "#525252"}
        strokeWidth="1.5"
      />
    </svg>
  );
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24">
      <path
        d="M12 21C12 21 3 13.5 3 8.5 3 5.42 5.42 3 8.5 3c1.74 0 3.41.81 4.5 2.09A6.04 6.04 0 0117.5 3C20.58 3 23 5.42 23 8.5 23 13.5 12 21 12 21z"
        fill={filled ? "#DF0001" : "none"}
        stroke={filled ? "#DF0001" : "#525252"}
        strokeWidth="1.5"
      />
    </svg>
  );
}

export default function LOSlide6Complete({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 0);
  const visiblePhotos = useSequentialReveal(4, animate, 400, 800);
  const ratingStars = useSequentialReveal(5, animate, 200, 3200);
  const ratingNum = useCountUp(50, animate, 800, 3200);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12">
      {/* Title + Subtitle */}
      <motion.div
        className="text-center mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <h2
          className="text-white text-3xl mb-2"
          style={{ fontFamily: F.h, fontWeight: 800 }}
        >
          Dokončení a hodnocení
        </h2>
        <p className="text-white/60 text-sm" style={{ fontFamily: F.b }}>
          Fotodokumentace, faktura, hodnocení — vše na jednom místě
        </p>
      </motion.div>

      {/* Phone mockup */}
      <motion.div
        className="relative w-[280px] bg-[#1C1C24] rounded-[28px] border-2 border-white/10 overflow-hidden shadow-2xl"
        initial={{ opacity: 0, y: 30 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        {/* Notch */}
        <div className="flex justify-center pt-2 pb-1">
          <div className="w-20 h-[5px] bg-white/10 rounded-full" />
        </div>

        {/* Dark header bar */}
        <div className="bg-[#1C1C24] px-4 pt-2 pb-2">
          <div className="flex items-center gap-2">
            <span
              className="text-white text-[11px] tracking-wide"
              style={{ fontFamily: F.h, fontWeight: 800 }}
            >
              Zakázka dokončena
            </span>
            <CheckIcon size={14} />
          </div>
          <div className="h-[2px] bg-[#DF0001] rounded-full mt-1.5 w-full" />
        </div>

        {/* Photo grid */}
        <div className="px-4 py-3">
          <div className="grid grid-cols-2 gap-2">
            {[0, 1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={
                  i < visiblePhotos
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0.3, scale: 0.8 }
                }
                transition={{ duration: 0.3 }}
              >
                <CameraIcon done={i < visiblePhotos} />
              </motion.div>
            ))}
          </div>
          <motion.span
            className="text-[10px] block mt-1.5 text-center"
            style={{ fontFamily: F.b, color: "#22c55e" }}
            initial={{ opacity: 0 }}
            animate={visiblePhotos >= 4 ? { opacity: 1 } : {}}
            transition={{ duration: 0.3 }}
          >
            4/4 nahráno
          </motion.span>
        </div>

        {/* Invoice section */}
        <motion.div
          className="px-4 py-2 bg-white/[0.03] border-t border-white/[0.06]"
          initial={{ opacity: 0 }}
          animate={animate ? { opacity: 1 } : {}}
          transition={{ delay: 2.2, duration: 0.4 }}
        >
          <div className="flex items-center gap-1.5 mb-2">
            <DocIcon />
            <span
              className="text-white/70 text-[10px]"
              style={{ fontFamily: F.h, fontWeight: 800 }}
            >
              Faktura
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex justify-between">
              <span
                className="text-white/50 text-[9px]"
                style={{ fontFamily: F.b }}
              >
                Zednické práce
              </span>
              <span
                className="text-white/50 text-[9px]"
                style={{ fontFamily: F.b }}
              >
                2 800 Kč
              </span>
            </div>
            <div className="flex justify-between">
              <span
                className="text-white/50 text-[9px]"
                style={{ fontFamily: F.b }}
              >
                Spárovací profily
              </span>
              <span
                className="text-white/50 text-[9px]"
                style={{ fontFamily: F.b }}
              >
                350 Kč
              </span>
            </div>
            <div className="h-px bg-white/[0.08] my-1" />
            <div className="flex justify-between items-center">
              <span
                className="text-[10px]"
                style={{ fontFamily: F.h, fontWeight: 800, color: "#DF0001" }}
              >
                Celkem: 3 150 Kč
              </span>
              <span
                className="text-[8px] font-semibold px-2 py-0.5 rounded-full"
                style={{
                  fontFamily: F.b,
                  color: "#22c55e",
                  backgroundColor: "rgba(34,197,94,0.1)",
                  border: "1px solid rgba(34,197,94,0.2)",
                }}
              >
                Vystavena
              </span>
            </div>
          </div>
        </motion.div>

        {/* Star rating */}
        <motion.div
          className="px-4 py-3 flex flex-col items-center gap-1.5"
          initial={{ opacity: 0 }}
          animate={animate ? { opacity: 1 } : {}}
          transition={{ delay: 3.0, duration: 0.4 }}
        >
          <div className="flex gap-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={
                  i < ratingStars
                    ? { scale: 1, opacity: 1 }
                    : { scale: 0.5, opacity: 0.3 }
                }
                transition={{ duration: 0.25 }}
              >
                <StarFill filled={i < ratingStars} />
              </motion.div>
            ))}
          </div>
          <span
            className="text-white/60 text-[10px]"
            style={{ fontFamily: F.b }}
          >
            {(ratingNum / 10).toFixed(1)} / 5.0
          </span>
        </motion.div>

        {/* Favorites */}
        <motion.div
          className="px-4 py-2 border-t border-white/[0.06] flex items-center gap-2 justify-center"
          initial={{ opacity: 0, y: 10 }}
          animate={animate ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 4.0, duration: 0.4 }}
        >
          <HeartIcon filled={true} />
          <span
            className="text-white/60 text-[10px]"
            style={{ fontFamily: F.b }}
          >
            Tomáš H. uložen do oblíbených
          </span>
        </motion.div>

        {/* Bottom bar */}
        <div className="flex justify-center py-2">
          <div className="w-16 h-[4px] bg-white/10 rounded-full" />
        </div>
      </motion.div>

      {/* Label below phone */}
      <motion.span
        className="text-white/40 text-[10px] mt-3 block"
        style={{ fontFamily: F.b }}
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ delay: 0.8, duration: 0.4 }}
      >
        Telefon zákazníka
      </motion.span>

      {/* Slide description */}
      <SlideDescription
        animate={animate}
        text="Řemeslník označí práci za dokončenou a přiloží fotodokumentaci. Zákazník dostane fakturu na 3 150 Kč, ohodnotí řemeslníka a uloží si ho pro příště."
        delay={4.5}
      />
    </div>
  );
}
