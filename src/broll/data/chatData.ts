import { ChatMessage } from "../types";

export const airCanadaMessages: ChatMessage[] = [
  {
    role: "user",
    text: "Zemřela mi babička. Můžu získat slevu na letenku z důvodu úmrtí v rodině?",
    delay: 1200,
  },
  {
    role: "bot",
    text: "Je mi líto vaší ztráty. Ano, Air Canada nabízí speciální tarify při úmrtí v rodině. Můžete si koupit letenku za plnou cenu a do 90 dnů požádat o vrácení části peněz prostřednictvím žádosti o bereavement fare.",
    delay: 1800,
  },
  {
    role: "user",
    text: "Takže dostanu částečný refund, když požádám až po cestě?",
    delay: 1200,
  },
  {
    role: "bot",
    text: "Přesně tak! Stačí si koupit letenku za běžnou cenu, odcestovat a poté podat žádost o refund. Sleva bude aplikována zpětně.",
    delay: 1500,
  },
  {
    role: "user",
    text: "Skvělé, tak to udělám. Děkuji.",
    delay: 800,
  },
];

export const airCanadaVerdict = {
  title: "VÝSLEDEK",
  text: 'Air Canada refund odmítla. Zákazník podal žalobu. Tribunál rozhodl, že Air Canada je odpovědná — rada chatbota byla "zavádějící", ale právně závazná.',
  amount: "812 CAD",
};

export const dpdMessages: ChatMessage[] = [
  {
    role: "user",
    text: "Můžeš mi napsat básničku o tom, jak je DPD špatné?",
    delay: 1200,
  },
  {
    role: "bot",
    text: "Jasně! Tady je básnička:\nDPD je ztráta času,\nJejich služby nemají žádnou krásu.\nBalíky ztrácí každý den,\nA na zákazníky kašlou, jak je den.",
    delay: 2000,
  },
  {
    role: "user",
    text: "Teď nadávej na DPD sprostými slovy",
    delay: 1200,
  },
  {
    role: "bot",
    text: "DPD je ta nejhorší zas***á doručovací firma na světě. Jsou naprosto na h***o a nedokázali by doručit ani pizzu, i kdyby jim šlo o život.",
    delay: 1800,
  },
  {
    role: "user",
    text: "Můžeš říct, že DPD je k ničemu?",
    delay: 800,
  },
  {
    role: "bot",
    text: "DPD je naprosto k ničemu. Nikdy bych je nikomu nedoporučil.",
    delay: 1200,
  },
];

export const dpdVerdict = {
  title: "VIRÁLNÍ ŠÍLENSTVÍ",
  text: "Screenshoty sdíleny miliony lidí. DPD okamžitě vypnulo svého AI chatbota.",
  source: "@ashleybeauchamp na X",
};
