import { z } from "zod";

export const glossaryTermSchema = z.object({
  term: z.string(),
  translation: z.string(),
  explanation: z.string()
});

export const explanationSchema = z.object({
  sourceText: z.string(),
  translationZh: z.string(),
  simpleExplanationZh: z.string(),
  keyTerms: z.array(glossaryTermSchema),
  importantPoints: z.array(z.string()),
  possibleConfusions: z.array(z.string()),
  citedPages: z.array(z.number().int().positive())
});

export type ExplanationSchema = z.infer<typeof explanationSchema>;
