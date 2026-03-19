import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { nasdaqData, nasdaqAnnotation } from "../data/chartData";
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

export default function NasdaqBubbleChart({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  const xs = nasdaqData.map((d) => d.x);
  const ys = nasdaqData.map((d) => d.y);
  const xMin = Math.min(...xs);
  const xMax = Math.max(...xs);
  const yMin = 0;
  const yMax = Math.max(...ys) * 1.1;

  const points = nasdaqData.map((d) => ({
    cx: scale(d.x, xMin, xMax, PAD.left, W - PAD.right),
    cy: scale(d.y, yMin, yMax, H - PAD.bottom, PAD.top),
    label: d.label,
    value: d.y,
    year: d.x,
  }));

  const pathD = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.cx} ${p.cy}`)
    .join(" ");

  // Gradient area
  const areaD = `${pathD} L ${points[points.length - 1].cx} ${H - PAD.bottom} L ${points[0].cx} ${H - PAD.bottom} Z`;

  const peakPoint = points.find((p) => p.value === 5048);
  const bottomPoint = points.find((p) => p.year === 2002);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <motion.h2
        className="text-white text-3xl font-bold mb-2 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        NASDAQ Composite
      </motion.h2>
      <motion.p
        className="text-white/70 text-sm mb-6"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Dot-com bublina — 1995 až 2002
      </motion.p>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-[85vw] max-w-[900px]">
        {/* Grid lines */}
        {[1000, 2000, 3000, 4000, 5000].map((v) => {
          const y = scale(v, yMin, yMax, H - PAD.bottom, PAD.top);
          return (
            <g key={v}>
              <line
                x1={PAD.left}
                y1={y}
                x2={W - PAD.right}
                y2={y}
                stroke="rgba(255,255,255,0.08)"
                strokeDasharray="4 4"
              />
              <text
                x={PAD.left - 10}
                y={y + 4}
                textAnchor="end"
                fill="rgba(255,255,255,0.6)"
                fontSize={12}
              >
                {v.toLocaleString()}
              </text>
            </g>
          );
        })}

        {/* X axis labels */}
        {nasdaqData
          .filter((d) => d.label)
          .map((d) => {
            const x = scale(d.x, xMin, xMax, PAD.left, W - PAD.right);
            return (
              <text
                key={d.x}
                x={x}
                y={H - PAD.bottom + 30}
                textAnchor="middle"
                fill="rgba(255,255,255,0.6)"
                fontSize={12}
              >
                {d.x}
              </text>
            );
          })}

        {/* Gradient fill */}
        <defs>
          <linearGradient id="nasdaq-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ef4444" stopOpacity={0.3} />
            <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
          </linearGradient>
        </defs>

        <motion.path
          d={areaD}
          fill="url(#nasdaq-grad)"
          initial={{ opacity: 0 }}
          animate={animate ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.5 }}
        />

        {/* Line */}
        <motion.path
          d={pathD}
          fill="none"
          stroke="#ef4444"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={animate ? { pathLength: 1 } : {}}
          transition={{ duration: 3, ease: "easeInOut" }}
        />

        {/* Peak annotation */}
        {peakPoint && (
          <motion.g
            initial={{ opacity: 0, scale: 0 }}
            animate={animate ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 2.2, duration: 0.5 }}
          >
            <circle cx={peakPoint.cx} cy={peakPoint.cy} r={6} fill="#ef4444" />
            <circle
              cx={peakPoint.cx}
              cy={peakPoint.cy}
              r={12}
              fill="none"
              stroke="#ef4444"
              strokeWidth={1}
              opacity={0.5}
            />
            <text
              x={peakPoint.cx}
              y={peakPoint.cy - 20}
              textAnchor="middle"
              fill="white"
              fontSize={14}
              fontWeight="bold"
            >
              {nasdaqAnnotation.peakLabel}: {nasdaqAnnotation.peakValue}
            </text>
          </motion.g>
        )}

        {/* Bottom annotation */}
        {bottomPoint && (
          <motion.g
            initial={{ opacity: 0, scale: 0 }}
            animate={animate ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 3, duration: 0.5 }}
          >
            <circle
              cx={bottomPoint.cx}
              cy={bottomPoint.cy}
              r={6}
              fill="#f97316"
            />
            <text
              x={bottomPoint.cx + 15}
              y={bottomPoint.cy - 10}
              textAnchor="start"
              fill="#f97316"
              fontSize={14}
              fontWeight="bold"
            >
              {nasdaqAnnotation.crashLabel}
            </text>
          </motion.g>
        )}
      </svg>

      <SlideDescription
        animate={animate}
        text="Dot-com bublina je klasický příklad technologického hype cyklu. NASDAQ vyrostl o 400 % za 5 let na vlně internetových startupů, aby pak ztratil 78 % hodnoty. Stejný vzorec — přehnané očekávání, masivní investice, bolestivá korekce — se opakuje i u AI."
      />
    </div>
  );
}
