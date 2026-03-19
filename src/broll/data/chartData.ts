import { ChartPoint, BarDataItem } from "../types";

// NASDAQ Composite 1995-2002 (dot-com bublina)
export const nasdaqData: ChartPoint[] = [
  { x: 1995, y: 1000, label: "1995" },
  { x: 1996, y: 1300 },
  { x: 1997, y: 1570 },
  { x: 1998, y: 2200 },
  { x: 1999, y: 4000, label: "1999" },
  { x: 2000, y: 5048, label: "Vrchol: 5 048" },
  { x: 2001, y: 2000 },
  { x: 2002, y: 1114, label: "2002: 1 114" },
];

// US Housing Index 2004-2012 (normalizováno na peak=100)
export const housingData: ChartPoint[] = [
  { x: 2004, y: 72, label: "2004" },
  { x: 2005, y: 88 },
  { x: 2006, y: 100, label: "Vrchol 2006" },
  { x: 2007, y: 94 },
  { x: 2008, y: 78, label: "Krize" },
  { x: 2009, y: 68 },
  { x: 2010, y: 65 },
  { x: 2011, y: 62 },
  { x: 2012, y: 64, label: "-33 %" },
];

// Nvidia akcie 2023-2025 (zjednodušeně měsíčně)
export const nvidiaData: ChartPoint[] = [
  { x: 0, y: 140, label: "Leden 2023" },
  { x: 1, y: 180 },
  { x: 2, y: 220 },
  { x: 3, y: 280 },
  { x: 4, y: 350 },
  { x: 5, y: 420 },
  { x: 6, y: 480, label: "Červen 2024" },
  { x: 7, y: 520 },
  { x: 8, y: 600 },
  { x: 9, y: 740 },
  { x: 10, y: 850 },
  { x: 11, y: 950 },
  { x: 12, y: 1050 },
  { x: 13, y: 1180 },
  { x: 14, y: 1350 },
  { x: 15, y: 1490, label: "Vrchol" },
  { x: 16, y: 1200 },
  { x: 17, y: 1100, label: "–279 mld. $" },
];

// Microsoft Azure AI tržby (čtvrtletně, miliardy)
export const azureRevenueData: BarDataItem[] = [
  { label: "Q1 2023", value: 21.5, color: "#3b82f6" },
  { label: "Q2 2023", value: 22.1, color: "#3b82f6" },
  { label: "Q3 2023", value: 23.4, color: "#3b82f6" },
  { label: "Q4 2023", value: 25.9, color: "#60a5fa" },
  { label: "Q1 2024", value: 28.5, color: "#60a5fa" },
  { label: "Q2 2024", value: 31.8, color: "#818cf8" },
  { label: "Q3 2024", value: 35.1, color: "#818cf8" },
  { label: "Q4 2024", value: 38.9, color: "#a78bfa" },
];

export const nvidiaCrashAnnotation = {
  text: "Největší jednodenní ztráta v historii amerických akcií",
  value: "279 mld. $",
};

export const nasdaqAnnotation = {
  peakLabel: "Dot-com vrchol",
  crashLabel: "Pokles 78 %",
  peakValue: "5 048",
  bottomValue: "1 114",
};
