import { SlideConfig } from "./types";
import BRollPresenter from "./BRollPresenter";
import NasdaqBubbleChart from "./components/NasdaqBubbleChart";
import HousingCrisisChart from "./components/HousingCrisisChart";
import NvidiaStockChart from "./components/NvidiaStockChart";
import AzureRevenueChart from "./components/AzureRevenueChart";
import AirCanadaChatbot from "./components/AirCanadaChatbot";
import DPDChatbot from "./components/DPDChatbot";
import GPT4ExamScores from "./components/GPT4ExamScores";
import HumaneRabbitReview from "./components/HumaneRabbitReview";
import PromptVsAIEngineer from "./components/PromptVsAIEngineer";
import MataVAviancaCase from "./components/MataVAviancaCase";
import DevinAIDebunk from "./components/DevinAIDebunk";
import ChainsawAnimation from "./components/ChainsawAnimation";
import IcebergAnimation from "./components/IcebergAnimation";
import TweetWall from "./components/TweetWall";
import GPTWrapperComparison from "./components/GPTWrapperComparison";

const slides: SlideConfig[] = [
  { component: NasdaqBubbleChart, label: "1 — NASDAQ Bubble" },
  { component: HousingCrisisChart, label: "2 — Housing Crisis" },
  { component: NvidiaStockChart, label: "3 — Nvidia Stock" },
  { component: AzureRevenueChart, label: "4 — Azure Revenue" },
  { component: AirCanadaChatbot, label: "5 — Air Canada Chatbot" },
  { component: DPDChatbot, label: "6 — DPD Chatbot" },
  { component: GPT4ExamScores, label: "7 — GPT-4 Exam Scores" },
  { component: HumaneRabbitReview, label: "8 — AI Hardware Flops" },
  { component: PromptVsAIEngineer, label: "9 — Role Evolution" },
  { component: MataVAviancaCase, label: "10 — Mata v. Avianca" },
  { component: DevinAIDebunk, label: "11 — Devin AI Debunk" },
  { component: ChainsawAnimation, label: "12 — Chainsaw Metaphor" },
  { component: IcebergAnimation, label: "13 — AI Iceberg" },
  { component: TweetWall, label: "14 — Tweet Wall" },
  { component: GPTWrapperComparison, label: "15 — GPT Wrappers" },
];

export default function BRollApp() {
  return <BRollPresenter slides={slides} />;
}
