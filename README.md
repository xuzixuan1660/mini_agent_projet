# CourseBridge

CourseBridge is a small agentic study copilot for international students. It starts with lecture PDFs and turns them into bilingual explanations, glossary terms, grounded Q&A, and exam-oriented summaries.

## Why this project

This project is intentionally scoped for a 2-3 week build:

- one clear user: international students
- one clear input: lecture PDFs
- one clear value: explain course material in simpler Chinese while preserving technical accuracy

## MVP

The first version should support:

- upload one PDF
- extract page-level text
- generate translation plus student-friendly explanation
- answer questions with page citations
- summarize the lecture into key points and likely exam topics

## Suggested stack

- `Next.js` with App Router
- `TypeScript`
- `OpenAI API`
- `SQLite` or `Postgres`
- `pdf-parse`
- optional vector retrieval once the page pipeline is stable

## Project structure

```text
course-bridge/
  app/
  components/
  lib/
  types/
```

## Next build steps

1. Add file upload storage and parsing route.
2. Persist `Document`, `Page`, `Chunk`, and `GlossaryTerm`.
3. Add structured model outputs for translation and explanation.
4. Add retrieval-backed Q&A with page citations.
5. Deploy and record a short demo.

## Current scaffold

- landing page for product framing
- MVP spec page
- architecture notes page
- upload API placeholder at `app/api/upload/route.ts`
- structured output schema in `lib/schemas.ts`
- prompt starter in `lib/prompts.ts`
- workspace preview page for the target UI

## Local setup

Create a `.env.local` file with at least:

```bash
OPENAI_API_KEY=your_key_here
```

Then install dependencies and run the app:

```bash
npm install
npm run dev
```

If `npm` is not available in your shell, use the Node runtime bundled with Codex or install a package manager first.
