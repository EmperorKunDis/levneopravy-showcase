export interface MythInfo {
  number: number;
  title: string;
  shortTitle: string;
}

export const myths: MythInfo[] = [
  {
    number: 1,
    title: "AI je jen bublina, která brzy splaskne",
    shortTitle: "Bublina",
  },
  { number: 2, title: "AI nahradí všechny profese", shortTitle: "Nahrazení" },
  {
    number: 3,
    title: "Stačí zadat prompt a AI všechno udělá",
    shortTitle: "Prompt",
  },
  {
    number: 4,
    title: "AI nedokáže nic kreativního / přesného",
    shortTitle: "Kreativita",
  },
  {
    number: 5,
    title: "Free ChatGPT stačí na všechno",
    shortTitle: "Free tier",
  },
  {
    number: 6,
    title: "AI prostě nasadím a ono to funguje",
    shortTitle: "Nasazení",
  },
  { number: 7, title: "GPT wrappery jsou budoucnost", shortTitle: "Wrappery" },
  {
    number: 8,
    title: "Prompt engineer je nejdůležitější role",
    shortTitle: "Prompt eng.",
  },
  {
    number: 9,
    title: "AI nepotřebuje lidský dohled",
    shortTitle: "Bez dohledu",
  },
  {
    number: 10,
    title: "AI potřebuješ všude za každou cenu",
    shortTitle: "AI všude",
  },
];
