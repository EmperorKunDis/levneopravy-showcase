import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import SlideDescription from "./SlideDescription";

export default function Printer3DContracts({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  const absurdItems = [
    { icon: "\u{1F4C4}", label: "Smlouva (2 strany A4)", color: "#f59e0b" },
    {
      icon: "\u{1F5A8}\u{FE0F}",
      label: "3D tisk\u00E1rna za 80 000 K\u010D",
      color: "#8b5cf6",
    },
    { icon: "\u{23F1}\u{FE0F}", label: "Tisk: 4 hodiny", color: "#ef4444" },
    {
      icon: "\u{1F58A}\u{FE0F}",
      label: "Pero: 2 K\u010D, 10 sekund",
      color: "#22c55e",
    },
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12">
      <motion.h2
        className="text-white text-3xl font-bold mb-2 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        {"3D tisk\u00E1rna na smlouvy"}
      </motion.h2>
      <motion.p
        className="text-white/70 text-sm mb-12"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {"AI v\u0161ude jen proto, \u017Ee ji m\u00E1 soused"}
      </motion.p>

      <div className="relative max-w-[700px] w-full">
        {/* 3D Printer SVG */}
        <motion.div
          className="flex justify-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={animate ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <svg viewBox="0 0 240 180" className="w-60 h-44">
            {/* Printer frame */}
            <motion.rect
              x={40}
              y={20}
              width={160}
              height={130}
              rx={8}
              fill="none"
              stroke="#8b5cf6"
              strokeWidth={2}
              initial={{ pathLength: 0 }}
              animate={animate ? { pathLength: 1 } : {}}
              transition={{ delay: 0.6, duration: 1 }}
            />
            {/* Print bed */}
            <motion.rect
              x={60}
              y={110}
              width={120}
              height={8}
              rx={2}
              fill="#8b5cf620"
              stroke="#8b5cf640"
              strokeWidth={1}
              initial={{ opacity: 0 }}
              animate={animate ? { opacity: 1 } : {}}
              transition={{ delay: 1.2 }}
            />
            {/* Nozzle */}
            <motion.path
              d="M 120 60 L 115 75 L 125 75 Z"
              fill="#f59e0b"
              stroke="#f59e0b"
              strokeWidth={1}
              initial={{ opacity: 0 }}
              animate={animate ? { opacity: [0, 1, 1] } : {}}
              transition={{ delay: 1.0, duration: 0.5 }}
            />
            {/* Paper coming out (absurd) */}
            <motion.rect
              x={90}
              y={80}
              width={60}
              height={25}
              rx={2}
              fill="none"
              stroke="#fff"
              strokeWidth={1}
              strokeDasharray="4 2"
              initial={{ opacity: 0, scaleY: 0 }}
              animate={animate ? { opacity: 1, scaleY: 1 } : {}}
              transition={{ delay: 1.5, duration: 0.8 }}
              style={{ transformOrigin: "center top" }}
            />
            <motion.text
              x={120}
              y={96}
              textAnchor="middle"
              fill="#fff"
              fontSize={7}
              initial={{ opacity: 0 }}
              animate={animate ? { opacity: 0.6 } : {}}
              transition={{ delay: 2 }}
            >
              SMLOUVA.pdf
            </motion.text>
            {/* Question marks */}
            {[0, 1, 2].map((i) => (
              <motion.text
                key={i}
                x={180 + i * 12}
                y={50 - i * 10}
                fill="#f59e0b"
                fontSize={16}
                fontWeight="bold"
                initial={{ opacity: 0, y: 10 }}
                animate={animate ? { opacity: [0, 1, 0], y: [10, -5] } : {}}
                transition={{
                  delay: 1.8 + i * 0.2,
                  duration: 1.2,
                  repeat: Infinity,
                  repeatDelay: 2,
                }}
              >
                ?
              </motion.text>
            ))}
          </svg>
        </motion.div>

        {/* Comparison cards */}
        <div className="grid grid-cols-2 gap-4 mt-4">
          {absurdItems.map((item, i) => (
            <motion.div
              key={item.label}
              className="rounded-xl border px-4 py-3 flex items-center gap-3"
              style={{
                backgroundColor: `${item.color}08`,
                borderColor: `${item.color}30`,
              }}
              initial={{ opacity: 0, y: 15 }}
              animate={animate ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.5 + i * 0.2 }}
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="text-white/80 text-sm">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <SlideDescription
        animate={animate}
        text={
          "Ne ka\u017Ed\u00FD probl\u00E9m pot\u0159ebuje AI \u0159e\u0161en\u00ED. Tisknout smlouvu na 3D tisk\u00E1rn\u011B je technicky mo\u017En\u00E9 \u2014 ale pero a pap\u00EDr sta\u010D\u00ED. Ne\u017E nasad\u00EDte AI, zeptejte se: existuje jednodu\u0161\u0161\u00ED \u0159e\u0161en\u00ED?"
        }
      />
    </div>
  );
}
