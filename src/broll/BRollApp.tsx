import { SlideConfig, BRollSlideProps } from "./types";
import BRollPresenter from "./BRollPresenter";

// Existing animation components
import NasdaqBubbleChart from "./components/NasdaqBubbleChart";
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
import GPTWrapperComparison from "./components/GPTWrapperComparison";
import IntroMontage from "./components/IntroMontage";
import MythTitleCard from "./components/MythTitleCard";
import PromptComparison from "./components/PromptComparison";
import InvoiceExtraction from "./components/InvoiceExtraction";
import OpenAITermsSlide from "./components/OpenAITermsSlide";
import VaultVsPostcard from "./components/VaultVsPostcard";
import F1MotorTrabant from "./components/F1MotorTrabant";
import EmailAutomationWorkflow from "./components/EmailAutomationWorkflow";
import WellVsPlumbing from "./components/WellVsPlumbing";
import QuickMontage from "./components/QuickMontage";
import AIReviewProcess from "./components/AIReviewProcess";
import AutopilotAnimation from "./components/AutopilotAnimation";
import CRMFromRecording from "./components/CRMFromRecording";
import Printer3DContracts from "./components/Printer3DContracts";
import SplitScreenConclusion from "./components/SplitScreenConclusion";
import OutroSlide from "./components/OutroSlide";

// Screenshot slide system
import ScreenshotImageSlide, {
  ScreenshotImageConfig,
} from "./components/ScreenshotImageSlide";
import { screenshotConfigs } from "./data/screenshotSlideConfigs";

// Factory for MythTitleCard with baked-in myth number
function createMythSlide(n: number) {
  const MythSlide = (props: BRollSlideProps) => (
    <MythTitleCard {...props} mythNumber={n} />
  );
  MythSlide.displayName = `MythTitle${n}`;
  return MythSlide;
}

// Factory for screenshot slides from config
function createScreenshotSlide(config: ScreenshotImageConfig) {
  const Slide = (props: BRollSlideProps) => (
    <ScreenshotImageSlide {...props} config={config} />
  );
  Slide.displayName = `Screenshot_${config.id}`;
  return Slide;
}

// Shorthand
const ss = (id: string) => createScreenshotSlide(screenshotConfigs[id]);

const slides: SlideConfig[] = [
  // ── INTRO ──────────────────────────────────────────────────
  { component: ss("S18"), label: "INTRO — Tweet AI KILL SOFTWARE" },
  { component: ss("S20"), label: "INTRO — X search AI bubble" },
  { component: ss("S22"), label: "INTRO — Business Insider" },
  { component: ss("S21"), label: "INTRO — Tweet workshop" },
  { component: ss("S23"), label: "INTRO — Tweet AI will change" },
  { component: ss("S19"), label: "INTRO — Anthropic $850k" },
  { component: IntroMontage, label: "INTRO — 10 Mýtů o AI" },

  // ── MÝTUS #1: AI je jen bublina ───────────────────────────
  { component: createMythSlide(1), label: "Mýtus #1 — Titulek" },
  { component: ss("S1"), label: "M1 — NASDAQ dot-com screenshot" },
  { component: NasdaqBubbleChart, label: "M1 — NASDAQ bublina detail" },
  { component: ss("S4"), label: "M1 — Microsoft Annual Report" },
  { component: AzureRevenueChart, label: "M1 — Azure tržby" },
  { component: ss("S2"), label: "M1 — Nvidia stock screenshot" },
  { component: NvidiaStockChart, label: "M1 — Nvidia akcie" },
  { component: ss("S3"), label: "M1 — GPT-4 zkoušky screenshot" },
  { component: GPT4ExamScores, label: "M1 — GPT-4 zkoušky" },

  // ── MÝTUS #2: AI nahradí všechny profese ──────────────────
  { component: createMythSlide(2), label: "Mýtus #2 — Titulek" },
  { component: ChainsawAnimation, label: "M2 — Metafora pily" },
  { component: ss("S10"), label: "M2 — Humane AI Pin screenshot" },
  { component: ss("S11"), label: "M2 — Rabbit R1 screenshot" },
  { component: HumaneRabbitReview, label: "M2 — AI hardware propadáky" },
  { component: ss("S8"), label: "M2 — Devin AI Medium screenshot" },
  { component: ss("S9"), label: "M2 — Devin AI tweet screenshot" },
  { component: DevinAIDebunk, label: "M2 — Devin AI vyvrácení" },

  // ── MÝTUS #3: Stačí zadat prompt ──────────────────────────
  { component: createMythSlide(3), label: "Mýtus #3 — Titulek" },
  { component: ss("S7"), label: "M3 — Mata v. Avianca screenshot" },
  { component: MataVAviancaCase, label: "M3 — Mata v. Avianca" },
  { component: PromptComparison, label: "M3 — Prompt srovnání" },
  { component: IcebergAnimation, label: "M3 — AI ledovec" },

  // ── MÝTUS #4: AI nedokáže nic přesného ────────────────────
  { component: createMythSlide(4), label: "Mýtus #4 — Titulek" },
  { component: InvoiceExtraction, label: "M4 — Extrakce faktur" },
  { component: ss("S3"), label: "M4 — GPT-4 zkoušky screenshot (reuse)" },
  { component: GPT4ExamScores, label: "M4 — GPT-4 zkoušky (reuse)" },

  // ── MÝTUS #5: Free ChatGPT stačí ─────────────────────────
  { component: createMythSlide(5), label: "Mýtus #5 — Titulek" },
  { component: ss("S13"), label: "M5 — OpenAI Terms screenshot" },
  { component: OpenAITermsSlide, label: "M5 — OpenAI Terms" },
  { component: VaultVsPostcard, label: "M5 — Pohlednice vs. trezor" },

  // ── MÝTUS #6: AI prostě nasadím ──────────────────────────
  { component: createMythSlide(6), label: "Mýtus #6 — Titulek" },
  { component: ss("S6"), label: "M6 — DPD chatbot screenshot" },
  { component: DPDChatbot, label: "M6 — DPD chatbot" },
  { component: ss("S5"), label: "M6 — Air Canada screenshot" },
  { component: AirCanadaChatbot, label: "M6 — Air Canada chatbot" },
  { component: F1MotorTrabant, label: "M6 — F1 motor v Trabantu" },

  // ── MÝTUS #7: GPT wrappery jsou budoucnost ────────────────
  { component: createMythSlide(7), label: "Mýtus #7 — Titulek" },
  { component: EmailAutomationWorkflow, label: "M7 — Email automatizace" },
  { component: ss("S14"), label: "M7 — Jasper pricing screenshot" },
  { component: ss("S15"), label: "M7 — Copy.ai pricing screenshot" },
  { component: ss("S16"), label: "M7 — Writesonic pricing screenshot" },
  { component: ss("S17"), label: "M7 — ChatGPT CZ pricing screenshot" },
  { component: GPTWrapperComparison, label: "M7 — GPT wrappery srovnání" },
  { component: WellVsPlumbing, label: "M7 — Studna vs. vodovod" },

  // ── MÝTUS #8: Prompt engineer je nejdůležitější ───────────
  { component: createMythSlide(8), label: "Mýtus #8 — Titulek" },
  { component: PromptComparison, label: "M8 — Prompt srovnání (reuse)" },
  { component: ss("S12"), label: "M8 — LinkedIn Jobs screenshot" },
  { component: PromptVsAIEngineer, label: "M8 — Evoluce rolí" },

  // ── MÝTUS #9: AI nepotřebuje dohled ──────────────────────
  { component: createMythSlide(9), label: "Mýtus #9 — Titulek" },
  { component: QuickMontage, label: "M9 — Selhání bez dohledu" },
  { component: AIReviewProcess, label: "M9 — Human-in-the-loop" },
  { component: AutopilotAnimation, label: "M9 — Autopilot" },

  // ── MÝTUS #10: AI potřebuješ všude ───────────────────────
  { component: createMythSlide(10), label: "Mýtus #10 — Titulek" },
  { component: ss("S10"), label: "M10 — Humane AI Pin (reuse)" },
  { component: ss("S11"), label: "M10 — Rabbit R1 (reuse)" },
  { component: CRMFromRecording, label: "M10 — CRM z nahrávky" },
  { component: Printer3DContracts, label: "M10 — 3D tiskárna" },

  // ── ZÁVĚR ─────────────────────────────────────────────────
  { component: SplitScreenConclusion, label: "ZÁVĚR — Tři přístupy" },
  { component: OutroSlide, label: "OUTRO — Praut" },
];

export default function BRollApp() {
  return <BRollPresenter slides={slides} />;
}
