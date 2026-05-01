import Link from "next/link";
import {
  BookOpenText,
  FileSearch,
  Languages,
  NotebookPen,
  SearchCheck,
  Sparkles
} from "lucide-react";
import { UploadForm } from "@/components/upload-form";

const features = [
  {
    icon: Languages,
    title: "Glossary-aware translation",
    description:
      "Keeps technical terms stable across pages and surfaces a bilingual terminology list."
  },
  {
    icon: BookOpenText,
    title: "Student-friendly explanation",
    description:
      "Rewrites dense lecture content into simpler Chinese explanations without dropping the source meaning."
  },
  {
    icon: SearchCheck,
    title: "Grounded Q&A",
    description:
      "Answers questions with chunk retrieval and page citations instead of free-form guessing."
  }
];

const roadmap = [
  "Upload one lecture PDF and store page-level text chunks.",
  "Generate bilingual explanations for a selected page.",
  "Answer page-aware questions with citations and term glossary.",
  "Summarize the lecture into key points, likely exam topics, and confusing areas."
];

export default function HomePage() {
  return (
    <main className="shell">
      <section className="hero">
        <div className="card hero-copy">
          <span className="eyebrow">
            <Sparkles size={14} />
            Agentic study copilot for lecture PDFs
          </span>
          <h1>CourseBridge</h1>
          <p>
            Turn dense course slides into bilingual study material for international
            students. Start with one PDF, keep terminology consistent, and make every
            answer cite the source page.
          </p>
          <div className="hero-grid">
            <div className="stat">
              <strong>PDF first</strong>
              One format for the initial MVP keeps the parsing and QA surface small.
            </div>
            <div className="stat">
              <strong>Page-aware</strong>
              Store content by page so every explanation and answer can cite specific
              lecture pages.
            </div>
            <div className="stat">
              <strong>2-3 weeks</strong>
              The scope is trimmed to a realistic internship-ready demo.
            </div>
          </div>
        </div>

        <aside className="card panel">
          <h2>First milestone</h2>
          <p>
            Build the smallest usable loop: upload a PDF, parse page text, choose a page,
            then produce translation, explanation, and glossary output.
          </p>
          <UploadForm />
          <div className="actions" style={{ marginTop: 14 }}>
            <Link className="button secondary" href="/workspace">
              Open workspace preview
            </Link>
          </div>
        </aside>
      </section>

      <section className="card section">
        <h2>Core product surface</h2>
        <p>
          This first version is intentionally narrow. It should feel like a focused study
          tool, not a generic chatbot.
        </p>
        <div className="three-up">
          {features.map(({ icon: Icon, title, description }) => (
            <article className="feature" key={title}>
              <Icon size={18} />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="card section">
        <h2>Workspace sketch</h2>
        <div className="workspace">
          <div className="workspace-column">
            <h3>Left panel</h3>
            <p>Document list, page navigator, upload state, parsing status.</p>
            <div className="badge-list">
              <span className="badge">PDF upload</span>
              <span className="badge">Page chunks</span>
              <span className="badge">Glossary editor</span>
            </div>
          </div>
          <div className="workspace-column">
            <h3>Right panel</h3>
            <p>Translation, explanation, key terms, important points, and cited answers.</p>
            <div className="badge-list">
              <span className="badge">Translate</span>
              <span className="badge">Explain</span>
              <span className="badge">Ask</span>
              <span className="badge">Summarize</span>
            </div>
          </div>
        </div>
      </section>

      <section className="card section">
        <h2>Three-week roadmap</h2>
        <ol className="timeline">
          {roadmap.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
        <div className="actions" style={{ marginTop: 18 }}>
          <Link className="button" href="/docs/spec">
            Open MVP spec
          </Link>
          <Link className="button secondary" href="/docs/architecture">
            Review architecture notes
          </Link>
        </div>
        <p className="footer-note">
          The next step is wiring upload and parsing to real storage, then adding model
          calls with structured responses.
        </p>
      </section>
    </main>
  );
}
