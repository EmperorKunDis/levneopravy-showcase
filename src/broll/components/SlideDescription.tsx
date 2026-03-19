import { motion } from "framer-motion";

interface SlideDescriptionProps {
  text: string;
  animate: boolean;
  delay?: number;
}

export default function SlideDescription({
  text,
  animate,
  delay = 3.5,
}: SlideDescriptionProps) {
  return (
    <motion.div
      className="fixed bottom-16 left-1/2 -translate-x-1/2 max-w-[700px] w-[90vw] z-40"
      initial={{ opacity: 0, y: 20 }}
      animate={animate ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.6 }}
    >
      <div className="bg-black/70 backdrop-blur-md border border-white/[0.15] rounded-xl px-6 py-4 shadow-lg">
        <p className="text-white/90 text-[15px] leading-relaxed text-center">
          {text}
        </p>
      </div>
    </motion.div>
  );
}
