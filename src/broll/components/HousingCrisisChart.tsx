import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import { housingData } from "../data/chartData";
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

export default function HousingCrisisChart({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  const xs = housingData.map((d) => d.x);
  const xMin = Math.min(...xs);
  const xMax = Math.max(...xs);
  const yMin = 50;
  const yMax = 110;

  const points = housingData.map((d) => ({
    cx: scale(d.x, xMin, xMax, PAD.left, W - PAD.right),
    cy: scale(d.y, yMin, yMax, H - PAD.bottom, PAD.top),
    label: d.label,
    value: d.y,
    year: d.x,
  }));

  const pathD = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.cx} ${p.cy}`)
    .join(" ");
  const areaD = `${pathD} L ${points[points.length - 1].cx} ${H - PAD.bottom} L ${points[0].cx} ${H - PAD.bottom} Z`;

  const peakPoint = points.find((p) => p.value === 100);
  const crashPoint = points.find((p) => p.year === 2008);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <motion.h2
        className="text-white text-3xl font-bold mb-2 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        Americký trh s nemovitostmi
      </motion.h2>
      <motion.p
        className="text-white/70 text-sm mb-6"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Case-Shiller Index — Od vrcholu ke krachu
      </motion.p>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-[85vw] max-w-[900px]">
        {/* Grid lines */}
        {[60, 70, 80, 90, 100].map((v) => {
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
                {v}
              </text>
            </g>
          );
        })}

        {/* X axis */}
        {housingData
          .filter((_, i) => i % 2 === 0)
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

        <defs>
          <linearGradient id="housing-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f97316" stopOpacity={0.3} />
            <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
          </linearGradient>
        </defs>

        <motion.path
          d={areaD}
          fill="url(#housing-grad)"
          initial={{ opacity: 0 }}
          animate={animate ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.5 }}
        />

        <motion.path
          d={pathD}
          fill="none"
          stroke="#f97316"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={animate ? { pathLength: 1 } : {}}
          transition={{ duration: 3, ease: "easeInOut" }}
        />

        {peakPoint && (
          <motion.g
            initial={{ opacity: 0 }}
            animate={animate ? { opacity: 1 } : {}}
            transition={{ delay: 1.5, duration: 0.5 }}
          >
            <circle cx={peakPoint.cx} cy={peakPoint.cy} r={6} fill="#f97316" />
            <text
              x={peakPoint.cx}
              y={peakPoint.cy - 20}
              textAnchor="middle"
              fill="white"
              fontSize={14}
              fontWeight="bold"
            >
              Vrchol 2006
            </text>
          </motion.g>
        )}

        {crashPoint && (
          <motion.g
            initial={{ opacity: 0 }}
            animate={animate ? { opacity: 1 } : {}}
            transition={{ delay: 2.5, duration: 0.5 }}
          >
            <circle
              cx={crashPoint.cx}
              cy={crashPoint.cy}
              r={6}
              fill="#ef4444"
            />
            <rect
              x={crashPoint.cx - 60}
              y={crashPoint.cy + 10}
              width={120}
              height={30}
              rx={4}
              fill="#ef4444"
              opacity={0.9}
            />
            <text
              x={crashPoint.cx}
              y={crashPoint.cy + 30}
              textAnchor="middle"
              fill="white"
              fontSize={13}
              fontWeight="bold"
            >
              Krize 2008
            </text>
          </motion.g>
        )}
      </svg>

      <SlideDescription
        animate={animate}
        text="Realitní krize 2008 je další ukázkou, jak iracionální nadšení vede k bolestivému pádu. Ceny nemovitostí rostly na vlně levných hypoték a spekulací — stejně jako dnes rostou AI valuace na vlně hype a FOMO investorů. Vzorec se opakuje."
      />
    </div>
  );
}
