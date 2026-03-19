import { ScreenshotImageConfig } from "../components/ScreenshotImageSlide";
import { screenshots } from "./screenshotImages";

export const screenshotConfigs: Record<string, ScreenshotImageConfig> = {
  S1: {
    id: "S1",
    image: screenshots.s1,
    title: "NASDAQ Dot-com krach 2000",
    description:
      "NASDAQ Composite index během dot-com bubliny. Z vrcholu 5 048 bodů v březnu 2000 spadl na 1 114 v říjnu 2002 — propad o 78 %.",
    overlayText: "-78 %",
    overlayColor: "#ef4444",
  },
  S2: {
    id: "S2",
    image: screenshots.s2,
    title: "Nvidia — akcie a AI boom",
    description:
      "Nvidia se stala symbolem AI boomu. Její akcie vzrostly o tisíce procent díky poptávce po GPU pro trénování AI modelů.",
    overlayText: "NVDA",
    overlayColor: "#76b900",
  },
  S3: {
    id: "S3",
    image: screenshots.s3,
    title: "GPT-4 vs. profesní zkoušky",
    description:
      "GPT-4 překonalo 90 % účastníků bar exam a dalších profesních zkoušek. AI už není jen chatbot — je to kompetentní nástroj.",
    overlayText: "Top 10 %",
    overlayColor: "#8b5cf6",
  },
  S4: {
    id: "S4",
    image: screenshots.s4,
    title: "Microsoft — AI v Annual Report",
    description:
      "Microsoft investoval $13 miliard do OpenAI a integroval AI do celého ekosystému — od Azure po Copilot v Office.",
    overlayText: "$13B",
    overlayColor: "#0078d4",
  },
  S5: {
    id: "S5",
    image: screenshots.s5,
    title: "Air Canada — chatbot selhání",
    description:
      "Chatbot Air Canada slíbil zákazníkovi slevu na pohřební letenku, kterou aerolinky musely dodržet. Soud rozhodl proti Air Canada.",
    overlayText: "Soud",
    overlayColor: "#ef4444",
  },
  S6: {
    id: "S6",
    image: screenshots.s6,
    title: "DPD chatbot — PR katastrofa",
    description:
      "DPD chatbot začal nadávat zákazníkům a kritizovat vlastní firmu. Virální moment, který ukázal rizika nekontrolované AI.",
    overlayText: "Epic fail",
    overlayColor: "#dc2626",
  },
  S7: {
    id: "S7",
    image: screenshots.s7,
    title: "Mata v. Avianca — vymyšlené citace",
    description:
      "Právník použil ChatGPT k přípravě podání a AI vygenerovalo neexistující soudní případy. Soud uložil pokutu.",
    overlayText: "Halucinace",
    overlayColor: "#f59e0b",
  },
  S8: {
    id: "S8",
    image: screenshots.s8,
    title: "Devin AI — Medium článek",
    description:
      "Cognition Labs představil Devin jako 'prvního AI software inženýra'. Realita se ukázala být výrazně odlišná od marketingu.",
    overlayText: "Hype?",
    overlayColor: "#f97316",
  },
  S9: {
    id: "S9",
    image: screenshots.s9,
    title: "Devin AI — vyvrácení na X",
    description:
      "Komunita vývojářů rychle odhalila, že demo Devin AI bylo zavádějící. Většina úloh, které údajně zvládl, selhala v reálném testu.",
    overlayText: "Debunked",
    overlayColor: "#ef4444",
  },
  S10: {
    id: "S10",
    image: screenshots.s10,
    title: "Humane AI Pin — MKBHD recenze",
    description:
      "MKBHD označil Humane AI Pin za 'nejhorší produkt, který kdy recenzoval'. AI hardware bez jasného use-case.",
    overlayText: "Worst ever",
    overlayColor: "#ef4444",
  },
  S11: {
    id: "S11",
    image: screenshots.s11,
    title: "Rabbit R1 — MKBHD recenze",
    description:
      "Rabbit R1 sliboval AI asistenta v hardwarovém zařízení. V praxi — pomalý, nespolehlivý, nahraditelný telefonem.",
    overlayText: "Propadák",
    overlayColor: "#f97316",
  },
  S12: {
    id: "S12",
    image: screenshots.s12,
    title: "LinkedIn — AI pracovní pozice",
    description:
      "Počet pracovních pozic vyžadujících AI dovednosti roste exponenciálně. 'Prompt engineer' už ale nestačí — trh chce AI inženýry.",
    overlayText: "AI Jobs",
    overlayColor: "#0a66c2",
  },
  S13: {
    id: "S13",
    image: screenshots.s13,
    title: "OpenAI Terms of Service",
    description:
      "OpenAI ve svých podmínkách jasně říká: data z free verze mohou být použita k trénování modelů. Firemní data tam nepatří.",
    overlayText: "Vaše data",
    overlayColor: "#ef4444",
  },
  S14: {
    id: "S14",
    image: screenshots.s14,
    title: "Jasper AI — ceník",
    description:
      "Jasper AI — typický GPT wrapper. Premium cena za přidanou vrstvu nad GPT-4, kterou můžete mít přímo.",
    overlayText: "$49/mo",
    overlayColor: "#f59e0b",
  },
  S15: {
    id: "S15",
    image: screenshots.s15,
    title: "Copy.ai — ceník",
    description:
      "Copy.ai nabízí AI copywriting za $49/měsíc. Pod kapotou je to GPT s prompt šablonami.",
    overlayText: "$49/mo",
    overlayColor: "#f59e0b",
  },
  S16: {
    id: "S16",
    image: screenshots.s16,
    title: "Writesonic — ceník",
    description:
      "Writesonic — další wrapper nad GPT. Přidaná hodnota? Šablony a UI. Za $19/měsíc.",
    overlayText: "$19/mo",
    overlayColor: "#f59e0b",
  },
  S17: {
    id: "S17",
    image: screenshots.s17,
    title: "ChatGPT Plus — český ceník",
    description:
      "ChatGPT Plus za $20/měsíc dá přístup k GPT-4 přímo. Proč platit víc za wrapper?",
    overlayText: "$20/mo",
    overlayColor: "#10b981",
  },
  S18: {
    id: "S18",
    image: screenshots.s18,
    title: '"AI will KILL software engineering"',
    description:
      "Typický clickbait tweet předpovídající konec programování. Realita? AI mění, jak programujeme — nenahrazuje programátory.",
    overlayText: "Clickbait",
    overlayColor: "#ef4444",
  },
  S19: {
    id: "S19",
    image: screenshots.s19,
    title: "Anthropic — plat $850k pro AI inženýra",
    description:
      "Anthropic nabízí až $850k ročně za top AI talent. AI inženýrství je jedno z nejlépe placených odvětví v tech.",
    overlayText: "$850k",
    overlayColor: "#10b981",
  },
  S20: {
    id: "S20",
    image: screenshots.s20,
    title: '"Is AI a bubble?" — hledání na X',
    description:
      "Otázka, kterou si klade celý tech svět. Podívejme se na fakta místo názorů.",
    overlayText: "Bublina?",
    overlayColor: "#3b82f6",
  },
  S21: {
    id: "S21",
    image: screenshots.s21,
    title: "Tweet — AI workshop",
    description:
      "Praktické workshopy o AI se plní za minuty. Poptávka po reálných dovednostech roste.",
    overlayText: "Workshop",
    overlayColor: "#8b5cf6",
  },
  S22: {
    id: "S22",
    image: screenshots.s22,
    title: "Business Insider — AI článek",
    description:
      "Mainstream média pokrývají AI nonstop. Mezi hype a realitou je ale propast.",
    overlayText: "Média",
    overlayColor: "#f59e0b",
  },
  S23: {
    id: "S23",
    image: screenshots.s23,
    title: '"AI will change everything"',
    description:
      "Další virální tweet o AI. Změní AI všechno? Ne. Ale změní hodně — pokud víte jak.",
    overlayText: "Hype vs. realita",
    overlayColor: "#3b82f6",
  },
};
