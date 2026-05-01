export type Mode = "Translate" | "Explain" | "Ask" | "Summarize";

export type GlossaryTerm = {
  term: string;
  translation: string;
  explanation: string;
};

export type ExplanationPayload = {
  sourceText: string;
  translationZh: string;
  simpleExplanationZh: string;
  keyTerms: GlossaryTerm[];
  importantPoints: string[];
  possibleConfusions: string[];
  citedPages: number[];
};
