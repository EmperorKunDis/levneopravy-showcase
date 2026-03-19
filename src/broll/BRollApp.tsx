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
  { component: NasdaqBubbleChart, label: "1 — NASDAQ bublina" },
  { component: HousingCrisisChart, label: "2 — Krize bydlení" },
  { component: NvidiaStockChart, label: "3 — Nvidia akcie" },
  { component: AzureRevenueChart, label: "4 — Azure tržby" },
  { component: AirCanadaChatbot, label: "5 — Air Canada chatbot" },
  { component: DPDChatbot, label: "6 — DPD chatbot" },
  { component: GPT4ExamScores, label: "7 — GPT-4 zkoušky" },
  { component: HumaneRabbitReview, label: "8 — AI hardware propadáky" },
  { component: PromptVsAIEngineer, label: "9 — Evoluce rolí" },
  { component: MataVAviancaCase, label: "10 — Mata v. Avianca" },
  { component: DevinAIDebunk, label: "11 — Devin AI vyvrácení" },
  { component: ChainsawAnimation, label: "12 — Metafora pily" },
  { component: IcebergAnimation, label: "13 — AI ledovec" },
  { component: TweetWall, label: "14 — Zeď tweetů" },
  { component: GPTWrapperComparison, label: "15 — GPT wrappery" },
];

export default function BRollApp() {
  return <BRollPresenter slides={slides} />;
}
