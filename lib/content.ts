export const mvpSpec = {
  title: "CourseBridge MVP",
  summary:
    "A focused study copilot that helps international students understand lecture PDFs through bilingual translation, simplified explanations, and grounded Q&A.",
  user: "International students reading dense lecture slides or notes in English.",
  input: "One uploaded lecture PDF, parsed into pages and smaller text chunks.",
  output:
    "Bilingual page explanations, glossary terms, lecture summaries, and cited answers to questions.",
  successCriteria: [
    "Process a single lecture PDF in under five minutes for a normal classroom deck.",
    "Keep technical terms consistent within one document using a glossary-first translation pass.",
    "Answer at least five lecture-specific questions with page citations.",
    "Generate a useful summary with key points, likely exam topics, and confusing concepts."
  ],
  outOfScope: [
    "Multi-user collaboration or auth for the first version.",
    "Voice input, OCR-heavy scans, or image-rich slide understanding.",
    "Complex multi-agent planning or autonomous browsing.",
    "PPTX support before the PDF flow is stable."
  ]
};

export const architectureNotes = {
  flow: [
    "Upload PDF and store the raw file plus metadata.",
    "Extract text by page, then split pages into small semantic chunks.",
    "Persist document, page, and chunk records for later retrieval.",
    "Run translation and explanation on selected page chunks with a glossary prompt.",
    "Retrieve relevant chunks for questions and respond with cited page numbers."
  ],
  dataModel: [
    {
      name: "Document",
      description: "Title, upload timestamp, language settings, parse status, source file path."
    },
    {
      name: "Page",
      description: "Page number, raw extracted text, token estimate, page-level notes."
    },
    {
      name: "Chunk",
      description:
        "Chunk text, source page number, embedding or retrieval text, and checksum for deduplication."
    },
    {
      name: "GlossaryTerm",
      description:
        "Canonical English term, preferred Chinese translation, optional explanation and document scope."
    },
    {
      name: "QueryHistory",
      description:
        "User question, selected mode, retrieved chunk ids, response payload, and latency metrics."
    }
  ],
  tools: [
    "extractDocument(file): parse raw PDF text and basic metadata.",
    "chunkDocument(pages): split pages into retrieval-friendly units.",
    "translateWithGlossary(chunk, glossary): enforce stable terminology.",
    "explainForStudent(chunk): rewrite content into simpler Chinese explanations.",
    "retrieveRelevantChunks(question): return grounded context for answers.",
    "generateLectureSummary(document): synthesize key points and likely exam topics."
  ]
};
