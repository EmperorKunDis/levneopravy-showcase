import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import SlideDescription from "./SlideDescription";

export default function F1MotorTrabant({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12">
      <motion.h2
        className="text-white text-3xl font-bold mb-2 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        F1 motor v Trabantu
      </motion.h2>
      <motion.p
        className="text-white/70 text-sm mb-16"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Automatizujete chaos = rychlej&#x161;&#xED; chaos
      </motion.p>

      <div className="flex gap-16 items-center max-w-[900px]">
        {/* Trabant car */}
        <motion.div
          className="flex-1 flex flex-col items-center"
          initial={{ opacity: 0, x: -40 }}
          animate={animate ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <svg viewBox="0 0 200 140" className="w-64 h-44">
            {/* Car body */}
            <motion.path
              d="M 30 90 L 30 60 Q 30 50 40 50 L 80 50 L 100 30 L 150 30 Q 170 30 170 50 L 170 90"
              fill="none"
              stroke="#a3a3a3"
              strokeWidth={2}
              initial={{ pathLength: 0 }}
              animate={animate ? { pathLength: 1 } : {}}
              transition={{ delay: 0.6, duration: 1 }}
            />
            {/* Wheels */}
            <motion.circle
              cx={55}
              cy={95}
              r={12}
              fill="none"
              stroke="#a3a3a3"
              strokeWidth={2}
              initial={{ opacity: 0 }}
              animate={animate ? { opacity: 1 } : {}}
              transition={{ delay: 1.2 }}
            />
            <motion.circle
              cx={145}
              cy={95}
              r={12}
              fill="none"
              stroke="#a3a3a3"
              strokeWidth={2}
              initial={{ opacity: 0 }}
              animate={animate ? { opacity: 1 } : {}}
              transition={{ delay: 1.2 }}
            />
            {/* Windows */}
            <motion.rect
              x={85}
              y={35}
              width={25}
              height={15}
              rx={2}
              fill="none"
              stroke="#64748b"
              strokeWidth={1.5}
              initial={{ opacity: 0 }}
              animate={animate ? { opacity: 1 } : {}}
              transition={{ delay: 1 }}
            />
            <motion.rect
              x={115}
              y={35}
              width={30}
              height={15}
              rx={2}
              fill="none"
              stroke="#64748b"
              strokeWidth={1.5}
              initial={{ opacity: 0 }}
              animate={animate ? { opacity: 1 } : {}}
              transition={{ delay: 1.1 }}
            />
          </svg>
          <motion.span
            className="text-white/50 text-sm mt-2"
            initial={{ opacity: 0 }}
            animate={animate ? { opacity: 1 } : {}}
            transition={{ delay: 1.3 }}
          >
            {"Trabant (v\u00e1\u0161 proces)"}
          </motion.span>
        </motion.div>

        {/* Plus sign */}
        <motion.div
          className="text-white/30 text-4xl font-light"
          initial={{ opacity: 0, scale: 0 }}
          animate={animate ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 1, type: "spring" }}
        >
          +
        </motion.div>

        {/* F1 Engine */}
        <motion.div
          className="flex-1 flex flex-col items-center"
          initial={{ opacity: 0, x: 40 }}
          animate={animate ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <svg viewBox="0 0 160 140" className="w-48 h-44">
            {/* Engine block */}
            <motion.rect
              x={30}
              y={30}
              width={100}
              height={70}
              rx={5}
              fill="none"
              stroke="#ef4444"
              strokeWidth={2}
              initial={{ pathLength: 0 }}
              animate={animate ? { pathLength: 1 } : {}}
              transition={{ delay: 0.8, duration: 0.8 }}
            />
            {/* Cylinders */}
            {[0, 1, 2, 3].map((i) => (
              <motion.rect
                key={i}
                x={40 + i * 22}
                y={15}
                width={16}
                height={20}
                rx={3}
                fill="none"
                stroke="#ef4444"
                strokeWidth={1.5}
                initial={{ opacity: 0, y: 5 }}
                animate={animate ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1.2 + i * 0.1 }}
              />
            ))}
            {/* Exhaust pipes */}
            <motion.path
              d="M 130 50 Q 150 50 150 70 Q 150 90 140 100"
              fill="none"
              stroke="#f97316"
              strokeWidth={2}
              initial={{ pathLength: 0 }}
              animate={animate ? { pathLength: 1 } : {}}
              transition={{ delay: 1.5, duration: 0.5 }}
            />
            {/* Power badge */}
            <motion.text
              x={80}
              y={72}
              textAnchor="middle"
              fill="#ef4444"
              fontSize={12}
              fontWeight="bold"
              initial={{ opacity: 0 }}
              animate={animate ? { opacity: 1 } : {}}
              transition={{ delay: 1.4 }}
            >
              1000 HP
            </motion.text>
          </svg>
          <motion.span
            className="text-red-400/70 text-sm mt-2"
            initial={{ opacity: 0 }}
            animate={animate ? { opacity: 1 } : {}}
            transition={{ delay: 1.5 }}
          >
            F1 motor (AI)
          </motion.span>
        </motion.div>
      </div>

      {/* Result: explosion */}
      <motion.div
        className="mt-12 flex flex-col items-center"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={animate ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 2, duration: 0.5, type: "spring" }}
      >
        <div className="text-4xl mb-2">&#x1F4A5;</div>
        <div className="text-red-400 font-bold text-lg">
          {"= Rychlej\u0161\u00ED chaos"}
        </div>
        <div className="text-white/50 text-sm mt-1">
          {"Nejd\u0159\u00EDv opravte proces, pak automatizujte"}
        </div>
      </motion.div>

      <SlideDescription
        animate={animate}
        text={
          "D\u00E1t AI do rozbit\u00E9ho procesu je jako d\u00E1t F1 motor do Trabantu \u2014 rozsype se to je\u0161t\u011B rychleji. Ne\u017E nasad\u00EDte AI, ujist\u011Bte se, \u017Ee v\u00E1\u0161 proces d\u00E1v\u00E1 smysl i bez n\u00ED."
        }
      />
    </div>
  );
}
