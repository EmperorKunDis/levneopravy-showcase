export interface InvoiceRow {
  id: string;
  vendor: string;
  amount: string;
  date: string;
  category: string;
  confidence: number;
}

export const invoiceRows: InvoiceRow[] = [
  {
    id: "FA-2024-0891",
    vendor: "Alza.cz",
    amount: "12 450 Kč",
    date: "2024-03-15",
    category: "Hardware",
    confidence: 0.98,
  },
  {
    id: "FA-2024-0892",
    vendor: "Google Cloud",
    amount: "$2,340.00",
    date: "2024-03-15",
    category: "Cloud",
    confidence: 0.95,
  },
  {
    id: "FA-2024-0893",
    vendor: "O2 Czech",
    amount: "3 890 Kč",
    date: "2024-03-16",
    category: "Telco",
    confidence: 0.97,
  },
  {
    id: "FA-2024-0894",
    vendor: "Škoda Auto",
    amount: "89 000 Kč",
    date: "2024-03-16",
    category: "Fleet",
    confidence: 0.92,
  },
  {
    id: "FA-2024-0895",
    vendor: "Zásilkovna",
    amount: "1 230 Kč",
    date: "2024-03-17",
    category: "Logistika",
    confidence: 0.99,
  },
  {
    id: "FA-2024-0896",
    vendor: "Figma Inc.",
    amount: "$45.00",
    date: "2024-03-17",
    category: "Software",
    confidence: 0.96,
  },
];
