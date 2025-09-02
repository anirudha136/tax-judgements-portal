export type Judgement = {
    id: string;
    title: string;
    link?: string;
    summary: string;
    questionOfLaw?: string;
    implications?: string;
    tags: string[]; // e.g. ["GST", "Input Tax Credit"]
    provision?: string; // e.g. "Sec. 2(11) CGST Act"
    date: string; // ISO date string (when added or date of judgement)
  };