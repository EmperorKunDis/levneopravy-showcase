import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";

export default function OutroSlide({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  const links = [
    { label: "YouTube", value: "@praut", color: "#ef4444" },
    { label: "Web", value: "praut.cz", color: "#3b82f6" },
    { label: "LinkedIn", value: "/in/martinsvanda", color: "#0a66c2" },
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12">
      {/* Logo / Brand */}
      <motion.div
        className="text-5xl font-black text-white mb-2 tracking-tight"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={animate ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.6, type: "spring" }}
      >
        PRAUT
      </motion.div>

      <motion.p
        className="text-white/50 text-sm mb-12"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        Automatizace, která dává smysl
      </motion.p>

      {/* Contact links */}
      <div className="flex gap-6 mb-12">
        {links.map((link, i) => (
          <motion.div
            key={link.label}
            className="text-center rounded-xl border px-6 py-4"
            style={{
              backgroundColor: `${link.color}08`,
              borderColor: `${link.color}25`,
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={animate ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 + i * 0.15 }}
          >
            <div className="text-white/40 text-xs mb-1">{link.label}</div>
            <div className="font-bold text-sm" style={{ color: link.color }}>
              {link.value}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Subscribe CTA */}
      <motion.div
        className="flex flex-col items-center gap-3"
        initial={{ opacity: 0, y: 20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 1.0, duration: 0.5 }}
      >
        <motion.div
          className="px-8 py-3 rounded-full bg-red-500 text-white font-bold text-lg cursor-pointer"
          animate={animate ? { scale: [1, 1.05, 1] } : {}}
          transition={{
            delay: 1.5,
            duration: 0.8,
            repeat: Infinity,
            repeatDelay: 2,
          }}
        >
          ODEBÍRAT
        </motion.div>
        <div className="text-white/30 text-xs">Zapněte zvoneček 🔔</div>
      </motion.div>

      {/* Decorative bottom line */}
      <motion.div
        className="absolute bottom-16 w-24 h-px bg-white/10"
        initial={{ scaleX: 0 }}
        animate={animate ? { scaleX: 1 } : {}}
        transition={{ delay: 1.5, duration: 0.5 }}
      />
    </div>
  );
}
