import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { nvidiaData, nvidiaCrashAnnotation } from "../data/chartData";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import SlideDescription from "./SlideDescription";

const W = 900;
const H = 500;
const PAD = { top: 60, right: 60, bottom: 60, left: 80 };

function scale(
  val: number,
  min: number,
  max: number,
  outMin: number,
  outMax: number,
) {
  return outMin + ((val - min) / (max - min)) * (outMax - outMin);
}

export default function NvidiaStockChart({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  const xs = nvidiaData.map((d) => d.x);
  const ys = nvidiaData.map((d) => d.y);
  const xMin = Math.min(...xs);
  const xMax = Math.max(...xs);
  const yMin = 0;
  const yMax = Math.max(...ys) * 1.1;

  const points = nvidiaData.map((d) => ({
    cx: scale(d.x, xMin, xMax, PAD.left, W - PAD.right),
    cy: scale(d.y, yMin, yMax, H - PAD.bottom, PAD.top),
    label: d.label,
    value: d.y,
  }));

  const pathD = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.cx} ${p.cy}`)
    .join(" ");
  const areaD = `${pathD} L ${points[points.length - 1].cx} ${H - PAD.bottom} L ${points[0].cx} ${H - PAD.bottom} Z`;

  const peakIdx = nvidiaData.findIndex((d) => d.label === "Vrchol");
  const crashIdx = nvidiaData.findIndex((d) => d.label === "–279 mld. $");

  // Split path at peak for green/red coloring
  const risePath = points
    .slice(0, peakIdx + 1)
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.cx} ${p.cy}`)
    .join(" ");
  const fallPath = points
    .slice(peakIdx)
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.cx} ${p.cy}`)
    .join(" ");

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <motion.h2
        className="text-white text-3xl font-bold mb-2 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <span className="text-[#76b900]">NVIDIA</span> — Cena akcií
      </motion.h2>
      <motion.p
        className="text-white/70 text-sm mb-6"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        AI čipový boom — a největší jednodenní krach v historii
      </motion.p>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-[85vw] max-w-[900px]">
        {/* Grid */}
        {[250, 500, 750, 1000, 1250, 1500].map((v) => {
          const y = scale(v, yMin, yMax, H - PAD.bottom, PAD.top);
          return (
            <g key={v}>
              <line
                x1={PAD.left}
                y1={y}
                x2={W - PAD.right}
                y2={y}
                stroke="rgba(255,255,255,0.06)"
                strokeDasharray="4 4"
              />
              <text
                x={PAD.left - 10}
                y={y + 4}
                textAnchor="end"
                fill="rgba(255,255,255,0.6)"
                fontSize={11}
              >
                ${v}
              </text>
            </g>
          );
        })}

        <defs>
          <linearGradient id="nv-rise-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#76b900" stopOpacity={0.25} />
            <stop offset="100%" stopColor="#76b900" stopOpacity={0} />
          </linearGradient>
        </defs>

        <motion.path
          d={areaD}
          fill="url(#nv-rise-grad)"
          initial={{ opacity: 0 }}
          animate={animate ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.5 }}
        />

        {/* Rise (green) */}
        <motion.path
          d={risePath}
          fill="none"
          stroke="#76b900"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={animate ? { pathLength: 1 } : {}}
          transition={{ duration: 2.5, ease: "easeInOut" }}
        />

        {/* Fall (red) */}
        <motion.path
          d={fallPath}
          fill="none"
          stroke="#ef4444"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={animate ? { pathLength: 1 } : {}}
          transition={{ duration: 0.8, delay: 2.5, ease: "easeIn" }}
        />

        {/* Peak dot */}
        {peakIdx >= 0 && (
          <motion.g
            initial={{ opacity: 0, scale: 0 }}
            animate={animate ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 2.5, duration: 0.4 }}
          >
            <circle
              cx={points[peakIdx].cx}
              cy={points[peakIdx].cy}
              r={6}
              fill="#76b900"
            />
            <text
              x={points[peakIdx].cx}
              y={points[peakIdx].cy - 18}
              textAnchor="middle"
              fill="#76b900"
              fontSize={14}
              fontWeight="bold"
            >
              Historické maximum
            </text>
          </motion.g>
        )}

        {/* Crash annotation */}
        {crashIdx >= 0 && (
          <motion.g
            initial={{ opacity: 0, scale: 0 }}
            animate={animate ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 3.3, duration: 0.5 }}
          >
            <circle
              cx={points[crashIdx].cx}
              cy={points[crashIdx].cy}
              r={6}
              fill="#ef4444"
            />
            <rect
              x={points[crashIdx].cx - 120}
              y={points[crashIdx].cy + 15}
              width={240}
              height={56}
              rx={6}
              fill="rgba(0,0,0,0.75)"
              stroke="#ef4444"
              strokeWidth={1.5}
            />
            <text
              x={points[crashIdx].cx}
              y={points[crashIdx].cy + 38}
              textAnchor="middle"
              fill="#ef4444"
              fontSize={18}
              fontWeight="bold"
            >
              {nvidiaCrashAnnotation.value}
            </text>
            <text
              x={points[crashIdx].cx}
              y={points[crashIdx].cy + 58}
              textAnchor="middle"
              fill="rgba(255,255,255,0.9)"
              fontSize={13}
              fontWeight="500"
            >
              {nvidiaCrashAnnotation.text}
            </text>
          </motion.g>
        )}
      </svg>

      <SlideDescription
        animate={animate}
        text="NVIDIA je symbol AI boomu — její akcie vyrostly o tisíce procent díky poptávce po GPU. Ale i giganti mohou ztratit stovky miliard za den. Pokud AI nepřinese slibované výnosy, kdo zaplatí účet za přehnané valuace?"
      />
    </div>
  );
}
