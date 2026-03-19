import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import { myths } from "../data/mythData";

interface MythTitleCardProps extends BRollSlideProps {
  mythNumber: number;
}

export default function MythTitleCard({
  isActive,
  mythNumber,
}: MythTitleCardProps) {
  const animate = useSlideAnimation(isActive, 200);
  const myth = myths.find((m) => m.number === mythNumber);
  const title = myth?.title ?? `Mýtus #${mythNumber}`;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12">
      {/* Decorative line top */}
      <motion.div
        className="w-24 h-px bg-red-500/60 mb-8"
        initial={{ scaleX: 0 }}
        animate={animate ? { scaleX: 1 } : {}}
        transition={{ duration: 0.5 }}
      />

      {/* Myth number */}
      <motion.div
        className="text-red-500 text-lg font-mono tracking-[0.3em] uppercase mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        Mýtus #{mythNumber}
      </motion.div>

      {/* Title */}
      <motion.h1
        className="text-white text-4xl md:text-5xl font-bold text-center max-w-[800px] leading-tight"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={animate ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.4, duration: 0.6, type: "spring" }}
      >
        {title}
      </motion.h1>

      {/* Decorative line bottom */}
      <motion.div
        className="w-24 h-px bg-red-500/60 mt-8"
        initial={{ scaleX: 0 }}
        animate={animate ? { scaleX: 1 } : {}}
        transition={{ delay: 0.6, duration: 0.5 }}
      />

      {/* Glowing background effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ delay: 0.3, duration: 1 }}
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(239,68,68,0.08) 0%, transparent 70%)",
          }}
        />
      </motion.div>
    </div>
  );
}
