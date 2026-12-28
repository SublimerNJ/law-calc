export type CaseNote = {
  slug: string;
  title: string;
  summary: string;
  court: string;
  docket: string;
  decided: string; // YYYY-MM-DD
  toolId: string;
  guideId?: string;
  facts: string;
  holding: string;
  caution: string;
  evidence: string[];
  sources: { label: string; url: string }[];
  lab: {
    setup: string;
    input: string;
    unit: string;
    min: number;
    max: number;
    initial: number;
    step: number;
    options: [string, string];
    explain: string;
    calculate: (value: number) => [number, number]; // two amounts in won
  };
};
