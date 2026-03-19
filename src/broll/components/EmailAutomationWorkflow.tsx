import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import SlideDescription from "./SlideDescription";
import PipelineFlow from "./PipelineFlow";

export default function EmailAutomationWorkflow({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  const steps = [
    { icon: "📧", label: "Email přijde", color: "#3b82f6" },
    { icon: "🧠", label: "AI klasifikuje", color: "#8b5cf6" },
    { icon: "📋", label: "CRM update", color: "#22c55e" },
    { icon: "📄", label: "Dokument", color: "#f59e0b" },
    { icon: "🔔", label: "Notifikace", color: "#ef4444" },
  ];

  const benefits = [
    { metric: "0 min", label: "Ruční práce", color: "#22c55e" },
    { metric: "< 30s", label: "Odezva", color: "#3b82f6" },
    { metric: "24/7", label: "Dostupnost", color: "#8b5cf6" },
    { metric: "99.5%", label: "Přesnost", color: "#f59e0b" },
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12">
      <motion.h2
        className="text-white text-3xl font-bold mb-2 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        Automatizace emailů end-to-end
      </motion.h2>
      <motion.p
        className="text-white/70 text-sm mb-12"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Email → AI → CRM → Dokument → Notifikace — bez zásahu člověka
      </motion.p>

      {/* Pipeline */}
      <motion.div
        className="mb-12"
        initial={{ opacity: 0, y: 10 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.4 }}
      >
        <PipelineFlow steps={steps} isActive={animate} delay={600} />
      </motion.div>

      {/* Workflow detail box */}
      <motion.div
        className="max-w-[700px] w-full rounded-xl border border-white/10 bg-white/5 p-6 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 2.5, duration: 0.5 }}
        style={{ boxShadow: "inset 0 0 60px rgba(0,0,0,0.4)" }}
      >
        <div className="text-white/50 text-xs uppercase tracking-wider mb-4">
          Příklad workflow
        </div>
        <div className="space-y-2 text-sm">
          {[
            {
              step: "1.",
              text: "Klient pošle email s objednávkou",
              color: "#3b82f6",
            },
            {
              step: "2.",
              text: "AI rozpozná intent + vytáhne data (produkt, množství, adresa)",
              color: "#8b5cf6",
            },
            {
              step: "3.",
              text: "Automaticky založí deal v CRM + přiřadí obchodníkovi",
              color: "#22c55e",
            },
            {
              step: "4.",
              text: "Vygeneruje potvrzení objednávky a odešle klientovi",
              color: "#f59e0b",
            },
            {
              step: "5.",
              text: "Notifikuje sklad + obchodníka přes Slack",
              color: "#ef4444",
            },
          ].map((item, i) => (
            <motion.div
              key={item.step}
              className="flex items-start gap-3"
              initial={{ opacity: 0, x: -10 }}
              animate={animate ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 2.8 + i * 0.2 }}
            >
              <span
                className="font-mono text-xs mt-0.5"
                style={{ color: item.color }}
              >
                {item.step}
              </span>
              <span className="text-white/70">{item.text}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Benefits row */}
      <div className="flex gap-6">
        {benefits.map((b, i) => (
          <motion.div
            key={b.label}
            className="text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={animate ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 4 + i * 0.15 }}
          >
            <div className="font-bold text-xl" style={{ color: b.color }}>
              {b.metric}
            </div>
            <div className="text-white/40 text-xs mt-1">{b.label}</div>
          </motion.div>
        ))}
      </div>

      <SlideDescription
        animate={animate}
        text="Tohle není sci-fi — tohle je Make.com + GPT-4 API. Jeden workflow zvládne příjem emailu, klasifikaci, update CRM, generování dokumentu a notifikaci. Čas nasazení: jeden den."
      />
    </div>
  );
}
