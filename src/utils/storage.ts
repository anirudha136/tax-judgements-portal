import { type Judgement } from "../types";

const KEY = "tax_judgements_v1";

// Sample judgements data for initial population
const SAMPLE_JUDGEMENTS: Judgement[] = [
  {
    id: "sample-1",
    title: "GST on Ocean Freight Services - Union of India vs. Mohit Minerals",
    link: "https://www.scobserver.in/cases/union-of-india-vs-mohit-minerals-gst-on-ocean-freight/",
    summary: "The Supreme Court held that ocean freight services provided by foreign shipping lines to Indian importers are not liable to GST under reverse charge mechanism.",
    questionOfLaw: "Whether ocean freight services provided by foreign shipping lines to Indian importers are liable to GST under reverse charge mechanism?",
    implications: "Importers are not required to pay GST on ocean freight services under reverse charge. This provides relief to importers and reduces compliance burden.",
    tags: ["GST", "Ocean Freight", "Reverse Charge", "Import", "Supreme Court"],
    provision: "Section 5(3) of IGST Act, 2017",
    date: "2022-05-19T00:00:00.000Z"
  },
  {
    id: "sample-2",
    title: "Input Tax Credit on Motor Vehicles - In Re: M/s. Mahindra & Mahindra Ltd.",
    link: "https://www.aar.gov.in/",
    summary: "The Authority for Advance Rulings held that ITC is not available on motor vehicles used for transportation of employees, even if used for business purposes.",
    questionOfLaw: "Whether input tax credit is available on motor vehicles used for transportation of employees?",
    implications: "Companies cannot claim ITC on motor vehicles used for employee transportation, increasing the cost of such vehicles for businesses.",
    tags: ["GST", "Input Tax Credit", "Motor Vehicles", "Employee Transportation", "AAR"],
    provision: "Section 17(5)(a) of CGST Act, 2017",
    date: "2023-03-15T00:00:00.000Z"
  },
  {
    id: "sample-3",
    title: "GST on Development Rights - Larsen & Toubro Ltd. vs. State of Karnataka",
    link: "https://www.karnataka.gov.in/",
    summary: "The Karnataka High Court held that development rights transferred by landowners to developers are liable to GST as supply of services.",
    questionOfLaw: "Whether transfer of development rights by landowners to developers constitutes supply of services under GST?",
    implications: "Development rights are now taxable under GST, affecting real estate transactions and joint development agreements.",
    tags: ["GST", "Development Rights", "Real Estate", "Joint Development", "High Court"],
    provision: "Section 7 of CGST Act, 2017",
    date: "2023-07-20T00:00:00.000Z"
  },
  {
    id: "sample-4",
    title: "GST on Corporate Guarantees - In Re: M/s. Tata Steel Ltd.",
    link: "https://www.aar.gov.in/",
    summary: "The AAR ruled that corporate guarantees provided by holding companies to subsidiaries are liable to GST as supply of services.",
    questionOfLaw: "Whether corporate guarantees provided by holding companies constitute supply of services under GST?",
    implications: "Corporate guarantees are now taxable under GST, affecting inter-company transactions and group structures.",
    tags: ["GST", "Corporate Guarantees", "Holding Company", "Subsidiary", "AAR"],
    provision: "Section 7 of CGST Act, 2017",
    date: "2023-09-10T00:00:00.000Z"
  },
  {
    id: "sample-5",
    title: "GST on Software Licenses - Microsoft Corporation vs. Commissioner of GST",
    link: "https://www.cestat.gov.in/",
    summary: "The CESTAT held that software licenses sold through digital distribution are liable to GST as supply of goods, not services.",
    questionOfLaw: "Whether software licenses sold digitally constitute supply of goods or services under GST?",
    implications: "Digital software licenses are treated as goods under GST, affecting tax rates and compliance for software companies.",
    tags: ["GST", "Software Licenses", "Digital Distribution", "Goods vs Services", "CESTAT"],
    provision: "Schedule II of CGST Act, 2017",
    date: "2023-11-05T00:00:00.000Z"
  }
];

export const loadJudgements = (): Judgement[] => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      // If no data exists, initialize with sample data
      saveJudgements(SAMPLE_JUDGEMENTS);
      return SAMPLE_JUDGEMENTS;
    }
    return JSON.parse(raw) as Judgement[];
  } catch {
    // If parsing fails, initialize with sample data
    saveJudgements(SAMPLE_JUDGEMENTS);
    return SAMPLE_JUDGEMENTS;
  }
};

export const saveJudgements = (list: Judgement[]) => {
  localStorage.setItem(KEY, JSON.stringify(list));
};

// export/import helpers
export const exportJudgements = () => {
  const data = JSON.stringify(loadJudgements(), null, 2);
  const blob = new Blob([data], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "judgements-export.json";
  a.click();
  URL.revokeObjectURL(url);
};

export const importJudgements = async (file: File) => {
  const text = await file.text();
  const imported = JSON.parse(text) as Judgement[];
  // naive merge: combine and dedupe by id
  const current = loadJudgements();
  const map = new Map<string, Judgement>();
  [...current, ...imported].forEach(j => map.set(j.id, j));
  const merged = Array.from(map.values());
  saveJudgements(merged);
  return merged;
};
