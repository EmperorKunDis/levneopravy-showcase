export interface CRMField {
  label: string;
  value: string;
  delay: number;
}

export const crmFields: CRMField[] = [
  { label: "Jméno klienta", value: "Tomáš Novák", delay: 0.5 },
  { label: "Firma", value: "DataFlow s.r.o.", delay: 1.0 },
  { label: "Email", value: "tomas@dataflow.cz", delay: 1.5 },
  { label: "Téma schůzky", value: "Automatizace fakturace", delay: 2.0 },
  { label: "Další kroky", value: "Poslat nabídku do pátku", delay: 2.5 },
  { label: "Budget", value: "50-100K Kč / měsíc", delay: 3.0 },
  { label: "Priorita", value: "Vysoká", delay: 3.5 },
];
