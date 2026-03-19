import { motion } from "framer-motion";
import { ReactNode } from "react";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import { useSequentialReveal } from "../hooks/useSequentialReveal";

export interface PipelineStep {
  icon: ReactNode;
  label: string;
  color?: string;
}

interface PipelineFlowProps {
  steps: PipelineStep[];
  isActive: boolean;
  delay?: number;
}

export default function PipelineFlow({
  steps,
  isActive,
  delay = 800,
}: PipelineFlowProps) {
  const animate = useSlideAnimation(isActive, 300);
  const visibleSteps = useSequentialReveal(steps.length, animate, 600, delay);

  return (
    <div className="flex items-center gap-2 flex-wrap justify-center">
      {steps.map((step, i) => (
        <div key={i} className="flex items-center gap-2">
          <motion.div
            className="flex flex-col items-center gap-2"
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={i < visibleSteps ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 0.4, type: "spring" }}
          >
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center border"
              style={{
                backgroundColor: `${step.color ?? "#3b82f6"}15`,
                borderColor: `${step.color ?? "#3b82f6"}40`,
              }}
            >
              <span className="text-2xl">{step.icon}</span>
            </div>
            <span
              className="text-xs font-medium text-center max-w-[80px]"
              style={{ color: `${step.color ?? "#3b82f6"}cc` }}
            >
              {step.label}
            </span>
          </motion.div>

          {/* Arrow between steps */}
          {i < steps.length - 1 && (
            <motion.div
              className="text-white/30 text-lg mt-[-20px]"
              initial={{ opacity: 0, x: -5 }}
              animate={i < visibleSteps - 1 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.3 }}
            >
              →
            </motion.div>
          )}
        </div>
      ))}
    </div>
  );
}
