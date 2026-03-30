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

const JOBS = [
  {
    dot: "#22c55e",
    worker: "Tomáš H.",
    customer: "Zákazník Praha 9",
    price: "3 150 Kč",
    badge: "Dokončeno",
    badgeColor: "#22c55e",
  },
  {
    dot: "#f59e0b",
    worker: "Pavel K.",
    customer: "Zákazník Brno",
    price: "4 200 Kč",
    badge: "Probíhá",
    badgeColor: "#f59e0b",
  },
  {
    dot: "#DF0001",
    worker: "Marek V.",
    customer: "Zákazník Olomouc",
    price: "2 800 Kč",
    badge: "Nová",
    badgeColor: "#DF0001",
  },
];

function ClipboardIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <rect
        x="5"
        y="3"
        width="14"
        height="18"
        rx="2"
        stroke="#525252"
        strokeWidth="1.5"
        fill="none"
      />
      <rect
        x="8"
        y="1"
        width="8"
        height="4"
        rx="1"
        stroke="#525252"
        strokeWidth="1.5"
        fill="none"
      />
    </svg>
  );
}

function PersonIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <circle
        cx="12"
        cy="8"
        r="4"
        stroke="#525252"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M4 20c0-4 4-7 8-7s8 3 8 7"
        stroke="#525252"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
        stroke="#525252"
        strokeWidth="1.5"
        fill="none"
      />
    </svg>
  );
}

function ArrowUpIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 19V5M5 12l7-7 7 7"
        stroke="#22c55e"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function LOSlide7Dashboard({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 0);
  const revenue = useCountUp(47850, animate, 2000, 1000);
  const visibleJobs = useSequentialReveal(3, animate, 400, 2000);

  const formatCurrency = (val: number) => val.toLocaleString("cs-CZ") + " Kč";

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
          Dashboard majitele
        </h2>
        <p className="text-white/60 text-sm" style={{ fontFamily: F.b }}>
          Všechny zakázky, řemeslníci a příjmy na jednom místě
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
          <span
            className="text-white text-[11px] tracking-wide"
            style={{ fontFamily: F.h, fontWeight: 800 }}
          >
            levné OPRAVY{" "}
            <span className="text-white/50 font-normal">— Admin</span>
          </span>
          <div className="h-[2px] bg-[#DF0001] rounded-full mt-1.5 w-full" />
        </div>

        {/* Revenue summary */}
        <div className="px-4 py-3 bg-white/[0.03]">
          <motion.span
            className="text-white text-[28px] block leading-tight"
            style={{ fontFamily: F.h, fontWeight: 800 }}
            initial={{ opacity: 0 }}
            animate={animate ? { opacity: 1 } : {}}
            transition={{ delay: 1.0, duration: 0.4 }}
          >
            {formatCurrency(revenue)}
          </motion.span>
          <span
            className="text-white/40 text-[10px] block mt-0.5"
            style={{ fontFamily: F.b }}
          >
            Příjmy tento měsíc
          </span>
          <motion.div
            className="flex items-center gap-1 mt-1.5"
            initial={{ opacity: 0 }}
            animate={animate ? { opacity: 1 } : {}}
            transition={{ delay: 1.5, duration: 0.4 }}
          >
            <ArrowUpIcon />
            <span
              className="text-[#22c55e] text-[10px]"
              style={{ fontFamily: F.b }}
            >
              +12 % oproti minulému měsíci
            </span>
          </motion.div>
        </div>

        {/* Active jobs list */}
        <div className="px-4 py-2 flex flex-col gap-2">
          {JOBS.map((job, i) => (
            <motion.div
              key={i}
              className="bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2 flex items-center gap-2"
              initial={{ opacity: 0, x: -20 }}
              animate={
                i < visibleJobs ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }
              }
              transition={{ duration: 0.35 }}
            >
              {/* Status dot */}
              <div
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: job.dot }}
              />
              {/* Info */}
              <div className="flex-1 min-w-0">
                <span
                  className="text-white text-[10px] block truncate"
                  style={{ fontFamily: F.b }}
                >
                  {job.worker} → {job.customer}
                </span>
                <span
                  className="text-white/50 text-[9px]"
                  style={{ fontFamily: F.b }}
                >
                  {job.price}
                </span>
              </div>
              {/* Badge */}
              <span
                className="text-[8px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0"
                style={{
                  fontFamily: F.b,
                  color: job.badgeColor,
                  backgroundColor: job.badgeColor + "18",
                  border: `1px solid ${job.badgeColor}33`,
                }}
              >
                {job.badge}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Stats row */}
        <motion.div
          className="flex justify-around px-4 py-3 mt-1 border-t border-white/[0.06]"
          initial={{ opacity: 0 }}
          animate={animate ? { opacity: 1 } : {}}
          transition={{ delay: 3.5, duration: 0.5 }}
        >
          <div className="flex items-center gap-1.5">
            <ClipboardIcon />
            <span
              className="text-white/60 text-[9px]"
              style={{ fontFamily: F.b }}
            >
              12 zakázek
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <PersonIcon />
            <span
              className="text-white/60 text-[9px]"
              style={{ fontFamily: F.b }}
            >
              8 řemeslníků
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <StarIcon />
            <span
              className="text-white/60 text-[9px]"
              style={{ fontFamily: F.b }}
            >
              4.8 hodnocení
            </span>
          </div>
        </motion.div>

        {/* Bottom bar (home indicator) */}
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
        Telefon majitele / Admin panel
      </motion.span>

      {/* Slide description */}
      <SlideDescription
        animate={animate}
        text="Majitel firmy vidí v reálném čase všechny zakázky, stav řemeslníků a celkové příjmy. Kompletní přehled podnikání v jedné aplikaci."
        delay={4.5}
      />
    </div>
  );
}
