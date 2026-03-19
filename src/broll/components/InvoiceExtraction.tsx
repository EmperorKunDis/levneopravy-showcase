import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import { useCountUp } from "../hooks/useCountUp";
import SlideDescription from "./SlideDescription";
import { invoiceRows } from "../data/invoiceData";

export default function InvoiceExtraction({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);
  const pdfCount = useCountUp(500, animate, 1500, 1000);
  const secondsCount = useCountUp(30, animate, 1000, 2500);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12">
      <motion.h2
        className="text-white text-3xl font-bold mb-2 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        Extrakce faktur pomocí AI
      </motion.h2>
      <motion.p
        className="text-white/70 text-sm mb-10"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        500 PDF → strukturovaná data za sekundy
      </motion.p>

      {/* Pipeline: PDFs -> AI -> Table */}
      <div className="flex items-center gap-8 mb-10 max-w-[800px]">
        {/* PDF Stack */}
        <motion.div
          className="flex flex-col items-center"
          initial={{ opacity: 0, x: -30 }}
          animate={animate ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <div className="relative w-20 h-24">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute w-16 h-20 rounded-lg border border-red-500/30 bg-red-500/10 flex items-center justify-center"
                style={{ top: i * 3, left: i * 3 }}
                initial={{ opacity: 0 }}
                animate={animate ? { opacity: 1 } : {}}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                <span className="text-red-400 text-xs font-mono">PDF</span>
              </motion.div>
            ))}
          </div>
          <div className="text-white/60 text-sm mt-3 font-mono">
            {pdfCount} souborů
          </div>
        </motion.div>

        {/* Arrow */}
        <motion.div
          className="text-white/30 text-2xl"
          initial={{ opacity: 0 }}
          animate={animate ? { opacity: 1 } : {}}
          transition={{ delay: 1.2 }}
        >
          →
        </motion.div>

        {/* AI Brain */}
        <motion.div
          className="flex flex-col items-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={animate ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 1.0, duration: 0.5, type: "spring" }}
        >
          <div className="w-20 h-20 rounded-full bg-blue-500/10 border-2 border-blue-500/30 flex items-center justify-center">
            <span className="text-3xl">🧠</span>
          </div>
          <div className="text-blue-400 text-xs mt-2 font-medium">
            AI Extrakce
          </div>
        </motion.div>

        {/* Arrow */}
        <motion.div
          className="text-white/30 text-2xl"
          initial={{ opacity: 0 }}
          animate={animate ? { opacity: 1 } : {}}
          transition={{ delay: 1.8 }}
        >
          →
        </motion.div>

        {/* Output table icon */}
        <motion.div
          className="flex flex-col items-center"
          initial={{ opacity: 0, x: 30 }}
          animate={animate ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 1.5, duration: 0.5 }}
        >
          <div className="w-20 h-20 rounded-xl bg-emerald-500/10 border-2 border-emerald-500/30 flex items-center justify-center">
            <span className="text-3xl">📊</span>
          </div>
          <div className="text-emerald-400 text-xs mt-2 font-medium">
            Strukturovaná data
          </div>
        </motion.div>
      </div>

      {/* Result table */}
      <motion.div
        className="w-full max-w-[800px] rounded-xl border border-white/10 bg-white/5 overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 2.0, duration: 0.5 }}
      >
        <div className="grid grid-cols-5 gap-px bg-white/5 text-xs">
          <div className="bg-white/10 px-3 py-2 text-white/50 font-medium">
            ID
          </div>
          <div className="bg-white/10 px-3 py-2 text-white/50 font-medium">
            Dodavatel
          </div>
          <div className="bg-white/10 px-3 py-2 text-white/50 font-medium">
            Částka
          </div>
          <div className="bg-white/10 px-3 py-2 text-white/50 font-medium">
            Datum
          </div>
          <div className="bg-white/10 px-3 py-2 text-white/50 font-medium">
            Confidence
          </div>
          {invoiceRows.slice(0, 4).map((row, i) => (
            <>
              <motion.div
                key={`${row.id}-id`}
                className="px-3 py-2 text-white/70 font-mono"
                initial={{ opacity: 0 }}
                animate={animate ? { opacity: 1 } : {}}
                transition={{ delay: 2.3 + i * 0.15 }}
              >
                {row.id}
              </motion.div>
              <motion.div
                key={`${row.id}-v`}
                className="px-3 py-2 text-white/70"
                initial={{ opacity: 0 }}
                animate={animate ? { opacity: 1 } : {}}
                transition={{ delay: 2.3 + i * 0.15 }}
              >
                {row.vendor}
              </motion.div>
              <motion.div
                key={`${row.id}-a`}
                className="px-3 py-2 text-white/70 font-mono"
                initial={{ opacity: 0 }}
                animate={animate ? { opacity: 1 } : {}}
                transition={{ delay: 2.3 + i * 0.15 }}
              >
                {row.amount}
              </motion.div>
              <motion.div
                key={`${row.id}-d`}
                className="px-3 py-2 text-white/70"
                initial={{ opacity: 0 }}
                animate={animate ? { opacity: 1 } : {}}
                transition={{ delay: 2.3 + i * 0.15 }}
              >
                {row.date}
              </motion.div>
              <motion.div
                key={`${row.id}-c`}
                className="px-3 py-2 font-mono"
                style={{ color: row.confidence > 0.95 ? "#22c55e" : "#f59e0b" }}
                initial={{ opacity: 0 }}
                animate={animate ? { opacity: 1 } : {}}
                transition={{ delay: 2.3 + i * 0.15 }}
              >
                {(row.confidence * 100).toFixed(0)}%
              </motion.div>
            </>
          ))}
        </div>
      </motion.div>

      {/* Time comparison */}
      <motion.div
        className="mt-8 flex items-center gap-8"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ delay: 3.0 }}
      >
        <div className="text-center">
          <div className="text-white/40 text-xs mb-1">Ručně</div>
          <div className="text-red-400 font-bold text-xl">2 dny</div>
        </div>
        <div className="text-white/30">vs.</div>
        <div className="text-center">
          <div className="text-white/40 text-xs mb-1">S AI</div>
          <div className="text-emerald-400 font-bold text-xl font-mono">
            {secondsCount}s
          </div>
        </div>
      </motion.div>

      <SlideDescription
        animate={animate}
        text="AI dokáže z 500 PDF faktur vytáhnout klíčová data za 30 sekund — práce, která by člověku zabrala 2 dny. Extrakce, kategorizace, validace — vše automaticky s 95%+ přesností."
      />
    </div>
  );
}
