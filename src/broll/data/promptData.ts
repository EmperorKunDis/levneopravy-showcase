export interface PromptExample {
  prompt: string;
  response: string;
}

export const badPrompt: PromptExample = {
  prompt: "Napiš mi něco o marketingu",
  response:
    "Marketing je proces, kterým firmy propagují své produkty a služby zákazníkům. Existuje mnoho typů marketingu, včetně digitálního marketingu, obsahového marketingu, sociálního marketingu... [generický blábol pokračuje]",
};

export const goodPrompt: PromptExample = {
  prompt:
    "Jsi senior copywriter pro B2B SaaS. Napiš 3 varianty emailového předmětu pro cold outreach na CFO ve firmách 50-200 zaměstnanců. Produkt: automatizace fakturace. Tón: profesionální, ne salesy. Max 50 znaků.",
  response:
    '1. "Vaši účetní tráví 40 % času ručním přepisem"\n2. "3 faktury/min — bez nového zaměstnance"\n3. "Automatická fakturace: ROI za 6 týdnů"',
};
