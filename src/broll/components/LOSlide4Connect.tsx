import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import SlideDescription from "./SlideDescription";

const maskedPhone = "+420 *** *** ***";
const revealedDigits = [
  { char: "+", idx: 0 },
  { char: "4", idx: 1 },
  { char: "2", idx: 2 },
  { char: "0", idx: 3 },
  { char: " ", idx: 4 },
  { char: "7", idx: 5 },
  { char: "7", idx: 6 },
  { char: "7", idx: 7 },
  { char: " ", idx: 8 },
  { char: "2", idx: 9 },
  { char: "3", idx: 10 },
  { char: "4", idx: 11 },
  { char: " ", idx: 12 },
  { char: "5", idx: 13 },
  { char: "6", idx: 14 },
  { char: "7", idx: 15 },
];

const trackingNodes = [
  { label: "Objednáno", done: true },
  { label: "Zítra 14:00", done: false },
  { label: "Dokončeno", done: false },
];

/* Inline SVG: checkmark in circle */
function CheckCircle({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" fill="#22c55e" />
      <path
        d="M8 12l3 3 5-5"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function LOSlide4Connect({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12">
      {/* Subtle header label */}
      <span
        className="text-white/40 text-[10px] mb-3 uppercase tracking-wider"
        style={{ fontFamily: "'Open Sans', sans-serif" }}
      >
        Telefon zákazníka
      </span>

      {/* ---- TOP: Confirmation card ---- */}
      <motion.div
        className="w-full max-w-[520px] rounded-2xl border border-[#22c55e]/30 p-6 mb-10"
        style={{
          background:
            "linear-gradient(135deg, rgba(34,197,94,0.06) 0%, rgba(0,0,0,0.3) 100%)",
          backdropFilter: "blur(12px)",
        }}
        initial={{ opacity: 0, y: -30 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        {/* Heading row */}
        <div className="flex items-center gap-3 mb-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={animate ? { scale: 1 } : {}}
            transition={{ delay: 0.7, type: "spring", stiffness: 300 }}
          >
            <CheckCircle size={28} />
          </motion.div>
          <h2
            className="text-[#22c55e] text-2xl tracking-tight"
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 800 }}
          >
            Nabídka přijata
          </h2>
        </div>

        {/* Worker info */}
        <motion.div
          className="mb-4"
          initial={{ opacity: 0 }}
          animate={animate ? { opacity: 1 } : {}}
          transition={{ delay: 1.0, duration: 0.4 }}
        >
          <p
            className="text-white text-lg font-semibold"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            Tomáš H. — Zedník
          </p>
          <p
            className="text-[#525252] text-sm mt-1"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            2 800 Kč &middot; Zítra 14:00
          </p>
        </motion.div>

        {/* Phone reveal */}
        <motion.div
          className="rounded-lg border border-[#DF0001]/20 px-4 py-3"
          style={{ background: "rgba(223,0,1,0.06)" }}
          initial={{ opacity: 0 }}
          animate={animate ? { opacity: 1 } : {}}
          transition={{ delay: 1.5, duration: 0.3 }}
        >
          <span
            className="text-white/40 text-xs uppercase tracking-wider block mb-1"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            Telefon řemeslníka
          </span>
          <span
            className="text-[#DF0001] text-lg font-mono tracking-widest"
            aria-label={maskedPhone}
          >
            {revealedDigits.map((d, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 6 }}
                animate={animate ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1.8 + i * 0.06, duration: 0.15 }}
              >
                {d.char}
              </motion.span>
            ))}
          </span>
        </motion.div>
      </motion.div>

      {/* ---- BOTTOM: Tracking bar ---- */}
      <motion.div
        className="w-full max-w-[600px]"
        initial={{ opacity: 0, y: 20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 2.5, duration: 0.5 }}
      >
        {/* Horizontal line + nodes */}
        <div className="relative flex items-center justify-between">
          {/* Background line */}
          <div className="absolute left-[12px] right-[12px] top-[12px] h-[3px] bg-white/10 rounded-full" />

          {/* Animated progress fill */}
          <motion.div
            className="absolute left-[12px] top-[12px] h-[3px] rounded-full bg-[#22c55e]"
            initial={{ width: 0 }}
            animate={animate ? { width: "28%" } : {}}
            transition={{ delay: 3.0, duration: 1.0, ease: "easeOut" }}
          />

          {/* Nodes */}
          {trackingNodes.map((node, i) => (
            <div key={node.label} className="flex flex-col items-center z-10">
              <motion.div
                initial={{ scale: 0 }}
                animate={animate ? { scale: 1 } : {}}
                transition={{
                  delay: 2.8 + i * 0.3,
                  type: "spring",
                  stiffness: 300,
                }}
              >
                {node.done ? (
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
                ) : (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      fill="none"
                      stroke="rgba(255,255,255,0.15)"
                      strokeWidth="2"
                    />
                  </svg>
                )}
              </motion.div>
              <motion.span
                className="text-white/60 text-xs mt-2"
                style={{ fontFamily: "'Open Sans', sans-serif" }}
                initial={{ opacity: 0 }}
                animate={animate ? { opacity: 1 } : {}}
                transition={{ delay: 3.0 + i * 0.3, duration: 0.3 }}
              >
                {node.label}
              </motion.span>
            </div>
          ))}
        </div>
      </motion.div>

      <SlideDescription
        animate={animate}
        text="Po přijetí nabídky se odhalí telefon řemeslníka. Termín zakázky sledujete jako doručení zásilky — přehledně a v reálném čase."
        delay={3.5}
      />
    </div>
  );
}
